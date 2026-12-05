// ============================================================
// THE MAGIC LAB — exam-mark (Exam Sanctum)
//
// Marks one learner's exam script now. Called by exam staff from exam-review.html with
//   { attempt_id, items?: ["1.2.3", …], mode?: "stability" }
//   items = re-mark only these written items (only their questions are sent: cheap)
//   mode "stability" = mark the written items again and only log the result (no marks change)
// For a whole class set at half price, see exam-mark-batch.
//
// - Objective items are marked here with exact rules (the browser's word is never used).
// - Written items go to Claude with the memo (prompt, schema and parsing: ../_shared/exam-mark-core.ts).
//   The model only chooses which memo points each answer earns, with a confidence, a flag for a
//   possibly-correct answer the memo misses (never awarded: the teacher decides) and three-part
//   feedback. The fourth part, a practice link, comes from the paper.
// - Only answers and an anonymous item id reach the API: no learner names.
// - Every call is logged in exam_ai_log (model, prompt version, memo and wordbank hashes, tokens, cost, time).
// - Handwritten (paper) scripts are marked only after the teacher checked the transcription.
// - AI marks are drafts. Learners see nothing until the teacher releases.
//
// Secrets: ANTHROPIC_API_KEY. Optional: EXAM_MARK_MODEL, EXAM_MARK_DAILY_CAP (scripts per day, default 800).
// ============================================================

import { createClient } from "npm:@supabase/supabase-js@2";
import Anthropic from "npm:@anthropic-ai/sdk";
import {
  type Q, MODEL, loadWordbank, buildScript, objectiveRows, blankRows, usageLog, parseReply,
} from "../_shared/exam-mark-core.ts";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_ANON_KEY = Deno.env.get("SUPABASE_ANON_KEY")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const SITE_URL = Deno.env.get("SITE_URL") ?? "https://themagiclab.co.za";
const DAILY_CAP = Number(Deno.env.get("EXAM_MARK_DAILY_CAP") ?? "800");

const ORIGINS = [SITE_URL, "https://www.themagiclab.co.za", "http://localhost:3000"];
function cors(req: Request): Record<string, string> {
  const o = req.headers.get("Origin") ?? "";
  return {
    "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : SITE_URL,
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

Deno.serve(async (req) => {
  const CORS = cors(req);
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (req.method !== "POST") return json({ error: "method" }, 405);

  const authHeader = req.headers.get("Authorization");
  if (!authHeader) return json({ error: "auth" }, 401);
  const userClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { global: { headers: { Authorization: authHeader } } });
  const { data: { user } } = await userClient.auth.getUser();
  if (!user) return json({ error: "auth" }, 401);
  const { data: staff } = await userClient.rpc("is_exam_staff");
  if (staff !== true) return json({ error: "forbidden" }, 403);

  let body: Q;
  try { body = await req.json(); } catch { return json({ error: "bad" }, 400); }
  const attemptId = String(body.attempt_id || "");
  if (!/^[0-9a-f-]{36}$/.test(attemptId)) return json({ error: "bad" }, 400);
  const only: Set<string> | null = Array.isArray(body.items) && body.items.length
    ? new Set(body.items.map(String).filter((s: string) => /^[0-9.]{3,15}$/.test(s))) : null;
  const stability = body.mode === "stability";

  const admin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
  const { data: att } = await admin.from("exam_attempts").select("id, sitting_id, status, deadline, answers, input_tokens, output_tokens, source, transcript_checked_at").eq("id", attemptId).maybeSingle();
  if (!att) return json({ error: "notfound" }, 404);
  // a handwritten script is marked only after a teacher has checked its transcription
  if (att.source === "paper" && !att.transcript_checked_at) return json({ error: "unchecked" }, 409);
  const timedOut = Date.now() > Date.parse(att.deadline) + 90_000;
  if (att.status !== "submitted" && !timedOut) return json({ error: "writing" }, 409);
  if (stability && att.status !== "submitted") return json({ error: "writing" }, 409);
  if (att.status !== "submitted") {
    await admin.from("exam_attempts").update({ status: "submitted", submitted_at: att.deadline, submit_kind: "time" }).eq("id", att.id);
  }
  const { data: sit } = await admin.from("exam_sittings").select("paper_id").eq("id", att.sitting_id).single();
  const { data: paper } = await admin.from("exam_papers").select("title, grade, subject, learner, memo").eq("id", sit!.paper_id).single();
  if (!paper) return json({ error: "paper" }, 404);
  const learner = paper.learner as Q, memo = paper.memo as Q, answers = (att.answers || {}) as Q;

  const kind = stability ? "stability" : only ? "remark" : "mark";
  const log: Q = { attempt_id: att.id, sitting_id: att.sitting_id, kind, requested_by: user.id };
  if (!stability) await admin.from("exam_attempts").update({ mark_status: "marking", mark_error: null }).eq("id", att.id);
  const fail = async (code: string, status: number, detail?: string, logIt = false) => {
    if (!stability) await admin.from("exam_attempts").update({ mark_status: "error", mark_error: (detail || code).slice(0, 300) }).eq("id", att.id);
    if (logIt) await admin.from("exam_ai_log").insert({ ...log, ok: false, error: (detail || code).slice(0, 300) });
    return json({ error: code, detail }, status);
  };

  // ── 1. objective items, by rule ──
  const rows = objectiveRows(att.id, learner, memo, answers);
  if (rows.length && !only && !stability) {
    const { error } = await admin.from("exam_marks").upsert(rows, { onConflict: "attempt_id,item_id" });
    if (error) return fail("db", 500, error.message);
  }

  // ── 2. written items, by AI ──
  const wordbank = await loadWordbank(admin, paper.grade);
  const { toAsk, blank, params, meta } = await buildScript(paper, answers, only, wordbank);
  const aiRows: Q[] = stability ? [] : blankRows(att.id, blank, memo, learner.lang);
  let summary: string | null = null, usage: Q = {}, model: string | null = null;

  if (params) {
    const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
    if (!apiKey) return fail("paused", 503, "no_key");
    const today = new Date(Date.now() + 2 * 3600e3).toISOString().slice(0, 10) + "T00:00:00+02:00";
    const { count } = await admin.from("exam_attempts").select("id", { count: "exact", head: true }).gte("marked_at", today);
    if ((count ?? 0) >= DAILY_CAP) return fail("cap", 429, "daily cap reached");
    Object.assign(log, meta, { model: MODEL });

    const client = new Anthropic({ apiKey, maxRetries: 3 });
    const t0 = Date.now();
    let msg: any;
    try {
      msg = await client.beta.messages.create({
        ...params,
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
      } as any);
    } catch (e) {
      console.error("claude call failed", e instanceof Anthropic.APIError ? `${e.status} ${e.message}` : e);
      if (e instanceof Anthropic.BadRequestError && /credit balance|billing/i.test(e.message)) return fail("paused", 503, "no_credit", true);
      if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) return fail("paused", 503, "bad_key", true);
      if (e instanceof Anthropic.RateLimitError) return fail("busy", 429, "rate limited, try again", true);
      return fail("ai", 502, e instanceof Error ? e.message : "AI call failed", true);
    }
    usage = msg.usage || {}; model = msg.model;
    Object.assign(log, usageLog(usage), { model, ms: Date.now() - t0 });
    let parsed;
    try { parsed = parseReply(msg, att.id, toAsk, memo, only); }
    catch (e) { return fail("ai", 502, (e as Error).message, true); }
    aiRows.push(...parsed.rows);
    summary = parsed.summary;
    await admin.from("exam_ai_log").insert({ ...log, ok: true, result: parsed.result });
  }

  // a stability run only measures: nothing is written to the marks
  if (stability) return json({ ok: true, stability: true, written: toAsk.length, usage, model });

  if (aiRows.length) {
    const { error } = await admin.from("exam_marks").upsert(aiRows, { onConflict: "attempt_id,item_id" });
    if (error) return fail("db", 500, error.message);
  }
  const upd: Q = { mark_status: "done", mark_error: null, marked_at: new Date().toISOString() };
  if (summary !== null) upd.ai_summary = summary;
  if (model) {
    upd.ai_model = model;
    upd.input_tokens = (att.input_tokens || 0) + (usage.input_tokens || 0) + (usage.cache_read_input_tokens || 0) + (usage.cache_creation_input_tokens || 0);
    upd.output_tokens = (att.output_tokens || 0) + (usage.output_tokens || 0);
  }
  await admin.from("exam_attempts").update(upd).eq("id", att.id);
  return json({ ok: true, objective: only ? 0 : rows.length, written: aiRows.length, usage, model });
});
