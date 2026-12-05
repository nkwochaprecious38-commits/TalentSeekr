"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Download, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Avatar } from "@/components/marketing/Mocks";
const STATUSES = ["shortlisted", "agent_review", "contacted", "replied", "rejected"];
export default function ProjectClient({ project, rows, canExport }: { project: { id: string; name: string; query: string }; rows: any[]; canExport: boolean }) {
  const sb = createClient(); const router = useRouter(); const [list, setList] = useState(rows); const [msg, setMsg] = useState("");
  async function setStatus(id: string, status: string) { const { error } = await sb.from("ts_project_candidates").update({ status }).eq("id", id); if (error) return setMsg(error.message); setList((l) => l.map((r) => r.id === id ? { ...r, status } : r)); }
  async function remove(id: string) { const { error } = await sb.from("ts_project_candidates").delete().eq("id", id); if (error) return setMsg(error.message); setList((l) => l.filter((r) => r.id !== id)); }
  async function del() { if (!confirm("Delete this project and its shortlist?")) return; const { error } = await sb.from("ts_projects").delete().eq("id", project.id); if (error) return setMsg(error.message); router.push("/app/projects"); router.refresh(); }
  async function exportCsv() {
    setMsg(""); const r = await fetch("/api/export", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ projectId: project.id }) });
    if (!r.ok) { const j = await r.json().catch(() => ({})); return setMsg(j.error || "Export failed."); }
    const url = URL.createObjectURL(await r.blob()); const a = document.createElement("a"); a.href = url; a.download = `${project.name}.csv`; a.click(); URL.revokeObjectURL(url);
  }
  return (<div>
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><h1 className="font-display text-[28px] font-semibold tracking-tight">{project.name}</h1><p className="text-[14px] text-muted">{project.query}</p></div>
      <div className="flex gap-2"><button onClick={exportCsv} className="btn-ghost btn-sm" disabled={!list.length}><Download size={15} />Export CSV{!canExport && " (paid)"}</button><button onClick={del} className="btn-ghost btn-sm text-rose-600"><Trash2 size={15} />Delete</button></div></div>
    {msg && <div className="mb-4 rounded-xl bg-amber-50 px-4 py-3 text-[14px] text-amber-900">{msg}</div>}
    {list.length === 0 ? <div className="card p-10 text-center text-muted">No candidates in this project yet.</div> :
      <div className="card divide-y divide-line">{list.map((r) => (
        <div key={r.id} className="flex flex-wrap items-center gap-3 p-4"><Avatar name={r.candidates?.full_name || "?"} size={40} />
          <div className="min-w-0 flex-1"><div className="font-medium">{r.candidates?.full_name}</div><div className="truncate text-[13px] text-muted">{r.candidates?.headline} · {r.candidates?.location}</div>{r.notes && <div className="mt-1 truncate text-[12.5px] text-soft">{r.notes}</div>}</div>
          <span className="text-[14px] font-semibold">{r.score ?? "—"}%</span>
          <select value={r.status} onChange={(e) => setStatus(r.id, e.target.value)} className="h-9 rounded-lg border border-line bg-white px-2 text-[13px]" aria-label="Status">{STATUSES.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}</select>
          <button onClick={() => remove(r.id)} aria-label="Remove" className="text-soft hover:text-rose-600"><Trash2 size={16} /></button></div>))}</div>}
  </div>);
}
