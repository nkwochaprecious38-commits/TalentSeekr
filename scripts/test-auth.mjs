// Smoke-tests Supabase email auth against the project in .env.local:  npm run test:auth
// Creates ONE throwaway user (example.com address) per run.
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";
const env = Object.fromEntries(readFileSync(new URL("../.env.local", import.meta.url), "utf8").split("\n").filter((l) => l.includes("=") && !l.startsWith("#")).map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1)]));
const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY, { auth: { persistSession: false } });
const email = `ts.smoke.${Date.now()}@example.com`, password = "Smoke-test-pass-1!"; let fail = 0;
const t = (n, c, x = "") => { console.log(`${c ? "PASS" : "FAIL"}  ${n} ${x}`); if (!c) fail++; };
const su = await sb.auth.signUp({ email, password }); t("sign up", !su.error && !!su.data.user, su.error?.message ?? "");
t("session issued (email auto-confirm on)", !!su.data.session, su.data.session ? "" : "— confirm-email is ON; sign-in needs the email link");
await sb.auth.signOut();
const bad = await sb.auth.signInWithPassword({ email, password: "nope-nope-1" }); t("wrong password rejected", !!bad.error, bad.error?.message ?? "");
const ok = await sb.auth.signInWithPassword({ email, password }); t("sign in", !ok.error && !!ok.data.session, ok.error?.message ?? "");
const me = await sb.auth.getUser(); t("session resolves user", me.data.user?.email === email);
const dup = await sb.auth.signUp({ email, password }); t("duplicate sign-up has no new identity", !dup.error ? dup.data.user?.identities?.length === 0 : true);
process.exit(fail ? 1 : 0);
