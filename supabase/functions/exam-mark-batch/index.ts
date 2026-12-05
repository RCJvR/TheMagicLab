// ============================================================
// THE MAGIC LAB — exam-mark-batch (Exam Sanctum)
//
// Marks a whole class set through Anthropic's Message Batches API: half the price of
// marking script by script; results within the hour as a rule (at most 24 hours).
// Called by exam staff from exam-review.html with
//   { action: "submit",  sitting_id }   rule-mark now, send every unmarked script's written answers as one batch
//   { action: "collect", sitting_id }   check open batches; when one has ended, store its marks
//   { action: "cancel",  sitting_id }   stop open batches (scripts go back to unmarked)
//
// Marking is identical to exam-mark (prompt, schema, parsing: ../_shared/exam-mark-core.ts).
// The memo sent is stored with the batch, so replies are read against the memo the model saw
// even if the teacher edits it meanwhile. Server-side fallbacks are not available in batches:
// a refused script comes back as failed, and the teacher marks it again one by one.
// Only answers and anonymous ids reach the API. Each script is logged in exam_ai_log.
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
  const sittingId = String(body.sitting_id || "");
  if (!/^[0-9a-f-]{36}$/.test(sittingId)) return json({ error: "bad" }, 400);
  const action = String(body.action || "");

  const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
  if (!apiKey) return json({ error: "paused", detail: "no_key" }, 503);
  const client = new Anthropic({ apiKey, maxRetries: 3 });
  const admin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

  const { data: sit } = await admin.from("exam_sittings").select("id, paper_id").eq("id", sittingId).maybeSingle();
  if (!sit) return json({ error: "notfound" }, 404);
  const { data: paper } = await admin.from("exam_papers").select("title, grade, subject, learner, memo").eq("id", sit.paper_id).single();
  if (!paper) return json({ error: "paper" }, 404);
  const learner = paper.learner as Q;

  // ─────────────────────────── submit ───────────────────────────
  if (action === "submit") {
    const { data: open } = await admin.from("exam_mark_batches").select("id").eq("sitting_id", sittingId).eq("status", "submitted").limit(1);
    if (open && open.length) return json({ error: "open_batch" }, 409);
    // close attempts whose time ran out, then take every handed-in, unmarked script
    const { data: all } = await admin.from("exam_attempts")
      .select("id, status, deadline, answers, source, transcript_checked_at, mark_status").eq("sitting_id", sittingId);
    const now = Date.now();
    const ready: Q[] = [];
    let waiting = 0;
    for (const a of all || []) {
      if (a.mark_status === "done" || a.mark_status === "marking") continue;
      const timedOut = now > Date.parse(a.deadline) + 90_000;
      if (a.status !== "submitted" && !timedOut) continue;
      if (a.source === "paper" && !a.transcript_checked_at) { waiting++; continue; }
      if (a.status !== "submitted") await admin.from("exam_attempts").update({ status: "submitted", submitted_at: a.deadline, submit_kind: "time" }).eq("id", a.id);
      ready.push(a);
    }
    if (!ready.length) return json({ ok: true, sent: 0, waiting });

    const wordbank = await loadWordbank(admin, paper.grade);
    const requests: Q[] = [], meta: Q = {};
    let doneNow = 0;
    for (const a of ready) {
      const answers = (a.answers || {}) as Q;
      const rows = objectiveRows(a.id, learner, paper.memo, answers);
      const built = await buildScript(paper, answers, null, wordbank);
      const pre = [...rows, ...blankRows(a.id, built.blank, paper.memo, learner.lang)];
      if (pre.length) {
        const { error } = await admin.from("exam_marks").upsert(pre, { onConflict: "attempt_id,item_id" });
        if (error) return json({ error: "db", detail: error.message }, 500);
      }
      if (!built.params) {   // nothing written to ask about: marked already
        await admin.from("exam_attempts").update({ mark_status: "done", mark_error: null, marked_at: new Date().toISOString() }).eq("id", a.id);
        doneNow++;
        continue;
      }
      requests.push({ custom_id: a.id, params: built.params });
      meta[a.id] = built.meta;
    }
    if (!requests.length) return json({ ok: true, sent: 0, done_now: doneNow, waiting });

    let batch: any;
    try { batch = await client.messages.batches.create({ requests } as any); }
    catch (e) {
      console.error("batch create failed", e instanceof Anthropic.APIError ? `${e.status} ${e.message}` : e);
      if (e instanceof Anthropic.BadRequestError && /credit balance|billing/i.test(e.message)) return json({ error: "paused", detail: "no_credit" }, 503);
      if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) return json({ error: "paused", detail: "bad_key" }, 503);
      return json({ error: "ai", detail: e instanceof Error ? e.message : "batch failed" }, 502);
    }
    const { error: be } = await admin.from("exam_mark_batches").insert({
      sitting_id: sittingId, batch_id: batch.id, requests: meta, memo: paper.memo, created_by: user.id,
    });
    if (be) return json({ error: "db", detail: be.message }, 500);
    await admin.from("exam_attempts").update({ mark_status: "marking", mark_error: "in a batch" }).in("id", Object.keys(meta));
    return json({ ok: true, sent: requests.length, done_now: doneNow, waiting, batch_id: batch.id });
  }

  // ─────────────────────────── collect / cancel ───────────────────────────
  if (action === "collect" || action === "cancel") {
    const { data: open } = await admin.from("exam_mark_batches").select("*").eq("sitting_id", sittingId).eq("status", "submitted").order("created_at");
    const report: Q[] = [];
    for (const b of open || []) {
      const ids = Object.keys(b.requests || {});
      if (action === "cancel") {
        try { await client.messages.batches.cancel(b.batch_id); } catch (e) { console.error("cancel", e); }
        await admin.from("exam_mark_batches").update({ status: "canceled", collected_at: new Date().toISOString() }).eq("id", b.id);
        await admin.from("exam_attempts").update({ mark_status: "none", mark_error: null }).in("id", ids).eq("mark_status", "marking");
        report.push({ batch: b.batch_id, canceled: true });
        continue;
      }
      let st: any;
      try { st = await client.messages.batches.retrieve(b.batch_id); }
      catch (e) { report.push({ batch: b.batch_id, error: e instanceof Error ? e.message : "retrieve failed" }); continue; }
      if (st.processing_status !== "ended") {
        report.push({ batch: b.batch_id, status: st.processing_status, counts: st.request_counts, created_at: b.created_at });
        continue;
      }
      // ended: read every result against the memo that was sent
      const memo = b.memo as Q;
      const byId = new Map((learner.items as Q[]).map((it) => [it.id, it]));
      let ok = 0, failed = 0;
      for await (const r of await client.messages.batches.results(b.batch_id)) {
        const aid = r.custom_id;
        const m = (b.requests || {})[aid];
        if (!m) continue;
        const log: Q = { attempt_id: aid, sitting_id: sittingId, kind: "mark", requested_by: b.created_by, model: MODEL,
          prompt_version: m.prompt_version, memo_hash: m.memo_hash, wordbank_hash: m.wordbank_hash, wordbank_terms: m.wordbank_terms, items: m.items };
        if (r.result.type !== "succeeded") {
          const why = r.result.type === "errored" ? "batch error: " + (r.result.error?.type || r.result.error?.error?.type || "unknown") : "batch " + r.result.type;
          await admin.from("exam_attempts").update({ mark_status: "error", mark_error: why.slice(0, 300) }).eq("id", aid);
          await admin.from("exam_ai_log").insert({ ...log, ok: false, error: why.slice(0, 300) });
          failed++;
          continue;
        }
        const msg = r.result.message as Q;
        const toAsk = (m.items as string[]).map((id) => byId.get(id)).filter(Boolean) as Q[];
        Object.assign(log, usageLog(msg.usage, true), { model: msg.model });
        let parsed;
        try { parsed = parseReply(msg, aid, toAsk, memo, null); }
        catch (e) {
          const why = (e as Error).message;
          await admin.from("exam_attempts").update({ mark_status: "error", mark_error: why.slice(0, 300) }).eq("id", aid);
          await admin.from("exam_ai_log").insert({ ...log, ok: false, error: why.slice(0, 300) });
          failed++;
          continue;
        }
        const { error } = await admin.from("exam_marks").upsert(parsed.rows, { onConflict: "attempt_id,item_id" });
        if (error) {
          await admin.from("exam_attempts").update({ mark_status: "error", mark_error: ("db: " + error.message).slice(0, 300) }).eq("id", aid);
          failed++;
          continue;
        }
        const u = msg.usage || {};
        const { data: prev } = await admin.from("exam_attempts").select("input_tokens, output_tokens").eq("id", aid).single();
        await admin.from("exam_attempts").update({
          mark_status: "done", mark_error: null, marked_at: new Date().toISOString(), ai_summary: parsed.summary, ai_model: msg.model,
          input_tokens: (prev?.input_tokens || 0) + (u.input_tokens || 0) + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0),
          output_tokens: (prev?.output_tokens || 0) + (u.output_tokens || 0),
        }).eq("id", aid);
        await admin.from("exam_ai_log").insert({ ...log, ok: true, result: parsed.result });
        ok++;
      }
      // scripts the batch never answered go back to unmarked
      await admin.from("exam_attempts").update({ mark_status: "error", mark_error: "no result in the batch" }).in("id", ids).eq("mark_status", "marking");
      await admin.from("exam_mark_batches").update({ status: "collected", counts: st.request_counts, collected_at: new Date().toISOString() }).eq("id", b.id);
      report.push({ batch: b.batch_id, status: "collected", marked: ok, failed });
    }
    return json({ ok: true, batches: report });
  }

  return json({ error: "bad" }, 400);
});
