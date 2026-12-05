"use client";
import { useState } from "react";
export default function ContactForm() {
  const [state, setState] = useState<"idle" | "loading" | "ok" | "err">("idle"); const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("loading");
    const body = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) setState("ok"); else { setState("err"); setMsg(j.error || "Something went wrong."); }
  }
  if (state === "ok") return <div className="card p-10 text-center"><div className="mb-3 text-4xl">🎉</div><h2 className="h-card">Thanks — we’ll be in touch</h2><p className="mt-2 text-muted">Expect a reply within one business day.</p></div>;
  return (<form onSubmit={submit} className="card space-y-4 p-8">
    <div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" required className="input" /></div><div><label className="label" htmlFor="email">Work email</label><input id="email" name="email" type="email" required className="input" /></div></div>
    <div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="company">Company</label><input id="company" name="company" className="input" /></div><div><label className="label" htmlFor="size">Team size</label><select id="size" name="size" className="input"><option>1–5</option><option>6–20</option><option>21–100</option><option>100+</option></select></div></div>
    <div><label className="label" htmlFor="message">How can we help?</label><textarea id="message" name="message" rows={4} required className="input !h-auto py-3" /></div>
    {state === "err" && <p className="text-[14px] text-rose-600">{msg}</p>}
    <button className="btn-primary w-full" disabled={state === "loading"}>{state === "loading" ? "Sending…" : "Request a demo"}</button></form>);
}
