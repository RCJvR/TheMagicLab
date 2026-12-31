// ============================================================
// THE MAGIC LAB — signup-notify
//
// Emails the admin mailbox about new accounts. The database calls it every
// five minutes, and only when somebody is waiting (supabase-signup-notify.sql).
//
// It takes no input. Who is new, and that each is told once, is decided by
// claim_signup_notices() in the database, and the mail only ever goes to the
// admin mailbox, so calling it by hand can do nothing that would not happen
// anyway. Learners are mentioned by grade and school only: many are children.
//
// Secrets: TITAN_SMTP_USER and TITAN_SMTP_PASS, the same as verify-email.
//   supabase functions deploy signup-notify
// ============================================================

import { createClient } from "npm:@supabase/supabase-js@2";
import { SMTPClient } from "https://deno.land/x/denomailer@1.6.0/mod.ts";

const SITE_URL = Deno.env.get("SITE_URL") ?? "https://themagiclab.co.za";
const SMTP_USER = Deno.env.get("TITAN_SMTP_USER") ?? "ruhan@themagiclab.co.za";
const SMTP_PASS = Deno.env.get("TITAN_SMTP_PASS");

type Row = { profile_id: string; kind: "teacher" | "signup"; name: string | null; email: string | null; grade: number | null; school: string | null; province: string | null; pending: boolean };
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
const line = (s: unknown, n = 120) => String(s ?? "").replace(/[\x00-\x1f\x7f]+/g, " ").trim().slice(0, n); // typed by strangers: one short line each

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  if (!SMTP_PASS) return json({ error: "TITAN_SMTP_PASS is not set" }, 500);
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data, error } = await db.rpc("claim_signup_notices");
  if (error) return json({ error: "Could not read the new accounts" }, 500);
  const rows = (data ?? []) as Row[];
  if (!rows.length) return json({ sent: 0 });

  const teachers = rows.filter((r) => r.kind === "teacher"), learners = rows.filter((r) => r.kind === "signup");
  const count = (n: number, w: string) => `${n} new ${w}${n === 1 ? "" : "s"}`;
  const subject = teachers.length === 1
    ? `New teacher: ${line(teachers[0].name || teachers[0].email, 50)}${learners.length ? ` and ${count(learners.length, "learner")}` : ""}`
    : [teachers.length ? count(teachers.length, "teacher") : "", learners.length ? count(learners.length, "learner") : ""].filter(Boolean).join(" and ");
  const parts: string[] = [];
  for (const t of teachers) {
    parts.push([`Teacher: ${line(t.name) || "no name given"}`, `Email: ${line(t.email)}`, `School: ${line(t.school) || "not given"}`,
      ...(t.province ? [`Province: ${line(t.province)}`] : []), t.pending ? "Waiting for you to approve them." : "Already has a teacher account."].join("\n"));
  }
  if (learners.length) {
    parts.push(`${count(learners.length, "learner")}:\n` + learners.map((l) => `- ${l.grade ? `Grade ${l.grade}` : "Grade not given"}, ${line(l.school) || "school not given"}`).join("\n"));
  }
  const content = `${parts.join("\n\n")}\n\n${teachers.some((t) => t.pending) ? "Open the Teacher Requests tab" : "Open the admin page"}:\n${SITE_URL}/admin.html`;

  const mail = new SMTPClient({ connection: { hostname: "smtp.titan.email", port: 465, tls: true, auth: { username: SMTP_USER, password: SMTP_PASS } } });
  try {
    await mail.send({ from: `The Magic Lab <${SMTP_USER}>`, to: SMTP_USER, subject, content });
  } catch (e) {
    console.error("signup-notify", (e as Error).message); // the claim runs out after 15 minutes, and these accounts are tried again
    return json({ error: "The email could not be sent" }, 502);
  } finally {
    try { await mail.close(); } catch { /* ignore */ }
  }
  const { error: e2 } = await db.rpc("finish_signup_notices", { ids: rows.map((r) => r.profile_id) });
  if (e2) console.error("signup-notify finish", e2.message);
  return json({ sent: rows.length });
});
