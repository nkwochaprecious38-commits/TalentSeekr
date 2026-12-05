"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

function friendly(m: string) {
  if (/invalid login/i.test(m)) return "That email and password don't match. Check them and try again.";
  if (/already registered|already been registered/i.test(m)) return "An account with this email already exists — try signing in instead.";
  if (/email not confirmed/i.test(m)) return "Please confirm your email first — check your inbox for the link.";
  if (/rate limit/i.test(m)) return "Too many attempts. Please wait a minute and try again.";
  if (/password/i.test(m) && /(least|short|weak)/i.test(m)) return "Choose a stronger password (at least 8 characters).";
  return m;
}
const Field = ({ id, label, ...p }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; id: string }) => (<div><label htmlFor={id} className="label">{label}</label><input id={id} name={id} className="input" {...p} /></div>);

function Inner({ mode }: { mode: "login" | "signup" | "forgot" | "reset" }) {
  const router = useRouter(); const params = useSearchParams(); const next = params.get("next") || "/app";
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [info, setInfo] = useState(""); const [show, setShow] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(""); setInfo(""); setBusy(true);
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    try {
      const sb = createClient();
      if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email: f.email.trim(), password: f.password });
        if (error) throw error; router.push(next); router.refresh();
      } else if (mode === "signup") {
        if (f.password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { data, error } = await sb.auth.signUp({ email: f.email.trim(), password: f.password, options: { data: { full_name: f.full_name, company: f.company }, emailRedirectTo: `${location.origin}/auth/callback` } });
        if (error) throw error;
        // Supabase returns an obfuscated user with no identities when the email is already registered.
        if (data.user && data.user.identities?.length === 0) throw new Error("An account with this email already exists — try signing in instead.");
        if (data.session) { router.push("/app"); router.refresh(); } else setInfo("Account created! Check your inbox for a confirmation link, then sign in.");
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(f.email.trim(), { redirectTo: `${location.origin}/auth/callback?next=/reset-password` });
        if (error) throw error; setInfo("If an account exists for that email, a reset link is on its way.");
      } else {
        if (f.password.length < 8) throw new Error("Password must be at least 8 characters.");
        if (f.password !== f.confirm) throw new Error("Passwords don't match.");
        const { error } = await sb.auth.updateUser({ password: f.password }); if (error) throw error;
        setInfo("Password updated. Redirecting…"); setTimeout(() => { router.push("/app"); router.refresh(); }, 900);
      }
    } catch (x: any) { setErr(friendly(x?.message || "Something went wrong.")); } finally { setBusy(false); }
  }

  const title = { login: "Welcome back", signup: "Create your account", forgot: "Reset your password", reset: "Choose a new password" }[mode];
  const sub = { login: "Sign in to keep sourcing.", signup: "Start free — no card required.", forgot: "We'll email you a secure link.", reset: "Pick something strong you haven't used before." }[mode];
  const cta = { login: "Sign in", signup: "Create account", forgot: "Send reset link", reset: "Update password" }[mode];
  const pw = (id: string, label: string, ac: string) => (
    <div><label htmlFor={id} className="label">{label}</label><div className="relative"><input id={id} name={id} type={show ? "text" : "password"} required minLength={mode === "login" ? 1 : 8} autoComplete={ac} className="input pr-11" />
      <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted" aria-label="Toggle password visibility">{show ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></div>);

  return (
    <div>
      <h1 className="font-display text-[32px] font-semibold tracking-tight">{title}</h1><p className="mt-2 text-muted">{sub}</p>
      <form onSubmit={submit} className="mt-8 space-y-4" noValidate={false}>
        {mode === "signup" && <><Field id="full_name" label="Full name" required autoComplete="name" /><Field id="company" label="Company (optional)" autoComplete="organization" /></>}
        {mode !== "reset" && <Field id="email" label="Work email" type="email" required autoComplete="email" />}
        {(mode === "login" || mode === "signup") && pw("password", "Password", mode === "login" ? "current-password" : "new-password")}
        {mode === "reset" && <>{pw("password", "New password", "new-password")}<Field id="confirm" label="Confirm password" type={show ? "text" : "password"} required minLength={8} autoComplete="new-password" /></>}
        {mode === "login" && <div className="text-right"><Link href="/forgot-password" className="text-[13.5px] text-brand hover:underline">Forgot password?</Link></div>}
        {err && <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-[14px] text-rose-700">{err}</p>}
        {info && <p role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-[14px] text-emerald-700">{info}</p>}
        <button className="btn-primary w-full" disabled={busy}>{busy && <Loader2 size={16} className="animate-spin" />}{cta}</button>
      </form>
      <p className="mt-6 text-center text-[14.5px] text-muted">
        {mode === "login" && <>New to TalentSeekr? <Link href="/signup" className="font-medium text-brand">Create an account</Link></>}
        {mode === "signup" && <>Already have an account? <Link href="/login" className="font-medium text-brand">Sign in</Link></>}
        {(mode === "forgot" || mode === "reset") && <Link href="/login" className="font-medium text-brand">Back to sign in</Link>}
      </p>
    </div>
  );
}
export default function AuthForm({ mode }: { mode: "login" | "signup" | "forgot" | "reset" }) { return <Suspense><Inner mode={mode} /></Suspense>; }
