// ============================================================
// THE MAGIC LAB — mat-teams
//
// Makes and manages the team logins for the WRO mat planner. Called only by
// admin.html ("Mat planner"), and only the admin gets past the check below.
//
//   { action: "list" }
//   { action: "create", teams: [{ name, mats }], school?, ends_on? }
//        school left out = Curro Durbanville, which also opens the whole Magic
//        Lab. Any other school's teams get the planner and the free tools.
//   { action: "password", user_id }                a new password
//   { action: "update",   user_id, mats, ends_on } other mats, another end date
//   { action: "active",   user_id, active }        switch a team off or on
//
// Teams sign in with a username. Supabase Auth needs an email address, so a
// team's is <username>@teams.themagiclab.co.za; auth.js adds that part. No mail
// is ever sent there. A password is in the answer once, when it is made. Only
// Supabase Auth keeps it, scrambled, so it can be replaced but never looked up.
//
// Needs supabase-mat-access.sql. Deploy WITH JWT verification on:
//   supabase functions deploy mat-teams
// ============================================================

import { createClient } from "npm:@supabase/supabase-js@2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_ANON_KEY = Deno.env.get("SUPABASE_ANON_KEY")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const SITE_URL = Deno.env.get("SITE_URL") ?? "https://themagiclab.co.za";
const ADMIN_ID = "31a201b0-f426-455a-973a-b1862001b748"; // same admin as supabase-profile-role-guard.sql
const DOMAIN = "teams.themagiclab.co.za";                // same as TEAM_DOMAIN in auth.js
const HOME_SCHOOL = "Curro Durbanville";
const MATS = ["elementary", "junior", "senior"];
const MAX_TEAMS = 30; // in one go

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": SITE_URL,
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...CORS_HEADERS, "Content-Type": "application/json" } });
}

// ── Usernames and passwords ──
const COLOURS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "silver", "gold", "white", "black", "brown", "bright", "quick", "brave", "clever", "happy", "lucky", "mighty", "sunny"];
const ANIMALS = ["lion", "zebra", "giraffe", "rhino", "hippo", "leopard", "cheetah", "eagle", "falcon", "penguin", "dolphin", "shark", "whale", "turtle", "rabbit", "tiger", "panda", "otter", "badger", "meerkat", "springbok", "kudu", "gecko", "parrot", "owl", "horse", "koala", "lizard", "buffalo", "ostrich"];
const rnd = (n: number) => { // an even pick from 0 to n-1
  const top = Math.floor(2 ** 32 / n) * n, a = new Uint32Array(1);
  do crypto.getRandomValues(a); while (a[0] >= top);
  return a[0] % n;
};
const password = () => `${COLOURS[rnd(COLOURS.length)]}-${ANIMALS[rnd(ANIMALS.length)]}-${1000 + rnd(9000)}`;
const slug = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const initials = (s: string) => slug(s).split("-").map((w) => w[0]).join("").slice(0, 5);

const text = (v: unknown, max: number) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const cleanMats = (v: unknown) => MATS.filter((m) => Array.isArray(v) && v.includes(m));
const isDate = (v: unknown) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v));

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS_HEADERS });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const authHeader = req.headers.get("Authorization");
  if (!authHeader) return json({ error: "Not authenticated" }, 401);
  const userClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { global: { headers: { Authorization: authHeader } } });
  const { data: { user }, error: userErr } = await userClient.auth.getUser();
  if (userErr || !user) return json({ error: "Not authenticated" }, 401);
  if (user.id !== ADMIN_ID) return json({ error: "Not authorized" }, 403);

  // deno-lint-ignore no-explicit-any
  let p: any;
  try { p = await req.json(); } catch { return json({ error: "Bad request" }, 400); }
  const db = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });

  if (p.ends_on != null && p.ends_on !== "" && !isDate(p.ends_on)) return json({ error: "That end date is not a date." }, 400);
  const ends_on: string | null = p.ends_on || null;

  // The mats of one team, replaced as a whole.
  async function setMats(user_id: string, mats: string[]) {
    const { error } = await db.from("mat_access").upsert(mats.map((mat) => ({ user_id, mat, ends_on })), { onConflict: "user_id,mat" });
    if (error) return error;
    const { error: e2 } = await db.from("mat_access").delete().eq("user_id", user_id).not("mat", "in", `(${mats.join(",")})`);
    return e2;
  }

  if (p.action === "list") {
    const [t, a] = await Promise.all([
      db.from("mat_teams").select("user_id, username, team_name, school, full_lab, active, created_at").order("created_at", { ascending: false }),
      db.from("mat_access").select("user_id, mat, ends_on"),
    ]);
    if (t.error || a.error) return json({ error: "The teams could not be read." }, 500);
    return json({ teams: t.data.map((x) => { const m = a.data.filter((r) => r.user_id === x.user_id); return { ...x, mats: MATS.filter((k) => m.some((r) => r.mat === k)), ends_on: m[0]?.ends_on ?? null }; }) });
  }

  if (p.action === "create") {
    let school = text(p.school, 80) || HOME_SCHOOL;
    const home = ["cdv", slug(HOME_SCHOOL)].includes(slug(school));
    if (home) school = HOME_SCHOOL;
    const teams = (Array.isArray(p.teams) ? p.teams : []).map((t: { name?: string; mats?: string[] }) => ({ name: text(t?.name, 60), mats: cleanMats(t?.mats) }));
    if (!teams.length || teams.length > MAX_TEAMS) return json({ error: `Give between 1 and ${MAX_TEAMS} team names at a time.` }, 400);
    for (const t of teams) {
      if (!slug(t.name)) return json({ error: `"${t.name}" needs at least one letter or number.` }, 400);
      if (!t.mats.length) return json({ error: `Choose at least one mat for ${t.name}.` }, 400);
    }
    const made = [], failed = [];
    for (const t of teams) {
      const base = `${home ? "cdv" : initials(school)}-${slug(t.name)}`.slice(0, 32).replace(/-+$/, "");
      const pass = password();
      let id = "", username = "", why = "";
      for (let n = 1; n <= 20 && !id; n++) { // the name is taken: add 2, 3 and so on
        username = n > 1 ? `${base}-${n}` : base;
        const { data, error } = await db.auth.admin.createUser({ email: `${username}@${DOMAIN}`, password: pass, email_confirm: true, user_metadata: { display_name: t.name } });
        if (data?.user) id = data.user.id;
        else if (!/already|exists/i.test(error?.message ?? "")) { why = error?.message ?? "unknown"; break; }
      }
      if (!id) { failed.push({ name: t.name, error: why || "No free username was found." }); continue; }
      // handle_new_user() has made the profile. "verified" is what opens the whole
      // Magic Lab for Curro Durbanville; other teams have no trial to start with.
      const steps = [
        await db.from("profiles").update({ school, display_name: t.name, cdv_status: home ? "verified" : "none", trial_ends_at: new Date().toISOString() }).eq("id", id),
        await db.from("mat_teams").insert({ user_id: id, username, team_name: t.name, school, full_lab: home }),
        { error: await setMats(id, t.mats) },
      ];
      const bad = steps.find((s) => s.error);
      if (bad) { // never leave half a login behind
        console.error("mat-teams create", username, bad.error);
        await db.auth.admin.deleteUser(id);
        failed.push({ name: t.name, error: "The login could not be saved." });
        continue;
      }
      made.push({ user_id: id, team_name: t.name, username, password: pass, mats: t.mats, school, ends_on });
    }
    return json({ made, failed });
  }

  // Everything below is about one team, and only a team: the admin's own
  // account and ordinary accounts can never be reached from here.
  const { data: team } = await db.from("mat_teams").select("user_id, username, team_name, school, full_lab").eq("user_id", text(p.user_id, 40)).maybeSingle();
  if (!team) return json({ error: "That team was not found." }, 404);

  if (p.action === "password") {
    const pass = password();
    const { error } = await db.auth.admin.updateUserById(team.user_id, { password: pass });
    if (error) return json({ error: "The password could not be changed." }, 500);
    const { data: m } = await db.from("mat_access").select("mat, ends_on").eq("user_id", team.user_id);
    return json({ made: [{ ...team, password: pass, mats: MATS.filter((k) => m?.some((r) => r.mat === k)), ends_on: m?.[0]?.ends_on ?? null }], failed: [] });
  }

  if (p.action === "update") {
    const mats = cleanMats(p.mats);
    if (!mats.length) return json({ error: "Choose at least one mat, or switch the team off." }, 400);
    const error = await setMats(team.user_id, mats);
    return error ? json({ error: "The change could not be saved." }, 500) : json({ ok: true });
  }

  if (p.action === "active") {
    const active = p.active === true;
    // The planner lock first: it works at once. Then the sign-in itself.
    const a = await db.from("mat_teams").update({ active }).eq("user_id", team.user_id);
    const b = await db.from("profiles").update({ cdv_status: active && team.full_lab ? "verified" : "none" }).eq("id", team.user_id);
    const c = await db.auth.admin.updateUserById(team.user_id, { ban_duration: active ? "none" : "876000h" });
    return a.error || b.error || c.error ? json({ error: "The change could not be saved." }, 500) : json({ ok: true });
  }

  return json({ error: "Unknown action" }, 400);
});
