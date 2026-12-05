"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Bot, Play, Pause, Loader2, Trash2, Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
type A = { id: string; name: string; role_brief: string; autonomy: string; status: string; project_id: string | null; last_run_at: string | null; last_found: number };
const AUT: Record<string, string> = { hands_off: "Fully hands-off", shortlist_checkpoint: "Review shortlist", sequence_checkpoint: "Review before sending" };
export default function AgentsClient({ ready, agents }: { ready: boolean; agents: A[] }) {
  const sb = createClient(); const router = useRouter(); const [f, setF] = useState({ name: "", brief: "", autonomy: "shortlist_checkpoint" }); const [busy, setBusy] = useState<string | null>(null); const [msg, setMsg] = useState("");
  async function create(e: React.FormEvent) {
    e.preventDefault(); setMsg(""); const { data: u } = await sb.auth.getUser();
    const { error } = await sb.from("ts_agents").insert({ user_id: u.user!.id, name: f.name, role_brief: f.brief, autonomy: f.autonomy });
    if (error) return setMsg(/does not exist|schema cache/i.test(error.message) ? "Run the Supabase migration to create agents." : error.message); setF({ name: "", brief: "", autonomy: "shortlist_checkpoint" }); router.refresh();
  }
  async function run(id: string) { setBusy(id); setMsg(""); const r = await fetch("/api/agents/run", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ agentId: id }) }); const j = await r.json().catch(() => ({})); setBusy(null); setMsg(r.ok ? `Evaluated ${j.evaluated} profiles · ${j.matched} strong matches · ${j.added} new in your queue.` : j.error || "Run failed."); router.refresh(); }
  async function toggle(a: A) { await sb.from("ts_agents").update({ status: a.status === "active" ? "paused" : "active" }).eq("id", a.id); router.refresh(); }
  async function del(id: string) { await sb.from("ts_agents").delete().eq("id", id); router.refresh(); }
  return (<div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
    <form onSubmit={create} className="card space-y-4 p-6 self-start"><h2 className="font-display text-[18px] font-semibold">New agent</h2>
      <div><label className="label">Agent name</label><input required className="input" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Backend engineer agent" /></div>
      <div><label className="label">Role brief</label><textarea required minLength={8} rows={4} className="input !h-auto py-3" value={f.brief} onChange={(e) => setF({ ...f, brief: e.target.value })} placeholder="Senior backend engineers in Lagos or Nairobi, fintech, 6+ years, Go or Python" /></div>
      <div><label className="label">Autonomy</label><select className="input" value={f.autonomy} onChange={(e) => setF({ ...f, autonomy: e.target.value })}>{Object.entries(AUT).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
      <button className="btn-primary w-full" disabled={!ready}><Plus size={16} />Create agent</button>{msg && <p role="status" className="rounded-xl bg-brand-50 px-4 py-3 text-[13.5px] text-brand-700">{msg}</p>}</form>
    <div className="space-y-4">{agents.length === 0 ? <div className="card p-10 text-center text-muted">No agents yet. Create your first one.</div> : agents.map((a) => (
      <div key={a.id} className="card p-5"><div className="flex items-start gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-100 text-brand"><Bot size={20} /></span>
        <div className="min-w-0 flex-1"><div className="flex items-center gap-2 font-medium">{a.name}<span className={`rounded-full px-2 py-0.5 text-[11px] ${a.status === "active" ? "bg-emerald-50 text-emerald-700" : "bg-tint text-muted"}`}>{a.status}</span></div><p className="mt-1 text-[13.5px] text-muted">{a.role_brief}</p>
          <p className="mt-2 text-[12.5px] text-soft">{AUT[a.autonomy]} · {a.last_run_at ? `last run ${new Date(a.last_run_at).toLocaleString()} · ${a.last_found} new` : "never run"}</p></div></div>
        <div className="mt-4 flex flex-wrap gap-2"><button onClick={() => run(a.id)} disabled={busy === a.id || a.status !== "active"} className="btn-primary btn-sm">{busy === a.id ? <Loader2 size={14} className="animate-spin" /> : <Play size={14} />}Run now</button>
          <button onClick={() => toggle(a)} className="btn-ghost btn-sm"><Pause size={14} />{a.status === "active" ? "Pause" : "Resume"}</button>
          {a.project_id && <Link href={`/app/projects/${a.project_id}`} className="btn-ghost btn-sm">Review queue</Link>}<button onClick={() => del(a.id)} aria-label="Delete" className="btn-ghost btn-sm text-rose-600"><Trash2 size={14} /></button></div></div>))}</div></div>);
}
