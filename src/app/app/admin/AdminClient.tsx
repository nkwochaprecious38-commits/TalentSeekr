"use client";
import { useState } from "react";
export default function AdminClient() {
  const [f, setF] = useState({ email: "", plan: "starter", ref: "" }); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  async function go(e: React.FormEvent) { e.preventDefault(); setBusy(true); const r = await fetch("/api/admin/activate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, ref: f.ref || undefined }) }); const j = await r.json().catch(() => ({})); setBusy(false); setMsg(r.ok ? "Plan activated." : j.error || "Failed."); }
  return (<form onSubmit={go} className="card max-w-[520px] space-y-4 p-6"><div><label className="label">Customer email</label><input required type="email" className="input" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></div>
    <div><label className="label">Plan</label><select className="input" value={f.plan} onChange={(e) => setF({ ...f, plan: e.target.value })}><option value="starter">Starter ($47)</option><option value="growth">Growth ($57)</option><option value="business">Business ($97)</option></select></div>
    <div><label className="label">Selar order reference (optional)</label><input className="input" value={f.ref} onChange={(e) => setF({ ...f, ref: e.target.value })} /></div>
    {msg && <p role="status" className="rounded-xl bg-brand-50 px-4 py-3 text-[14px] text-brand-700">{msg}</p>}<button disabled={busy} className="btn-primary">Activate plan</button></form>);
}
