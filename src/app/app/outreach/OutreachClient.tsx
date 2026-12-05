"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Loader2, Mail, Linkedin, Phone, Save, Send, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
type Step = { channel: "email" | "linkedin" | "call"; subject?: string; body: string; delay_days: number };
const Icon = { email: Mail, linkedin: Linkedin, call: Phone };

export default function OutreachClient({ ready, seqs, projects, sends }: { ready: boolean; seqs: { id: string; name: string; steps: Step[]; status: string; project_id: string | null }[]; projects: { id: string; name: string }[]; sends: { sequence_id: string; status: string }[] }) {
  const sb = createClient(); const router = useRouter();
  const [f, setF] = useState({ role: "", company: "", sender: "", pitch: "", tone: "friendly" });
  const [steps, setSteps] = useState<Step[]>([]); const [by, setBy] = useState(""); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState(""); const [name, setName] = useState(""); const [project, setProject] = useState("");
  async function compose() {
    setBusy(true); setMsg(""); const r = await fetch("/api/outreach/compose", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, company: f.company || undefined, sender: f.sender || undefined }) });
    const j = await r.json().catch(() => ({})); setBusy(false); if (!r.ok) return setMsg(j.error || "Could not compose."); setSteps(j.steps); setBy(j.generatedBy); if (!name) setName(`${f.role} outreach`);
  }
  const edit = (i: number, p: Partial<Step>) => setSteps((s) => s.map((x, j) => j === i ? { ...x, ...p } : x));
  async function save() {
    const { data: u } = await sb.auth.getUser(); const { error } = await sb.from("ts_sequences").insert({ user_id: u.user!.id, name: name || "Untitled sequence", steps, project_id: project || null });
    if (error) return setMsg(/does not exist|schema cache/i.test(error.message) ? "Run the Supabase migration to save sequences." : error.message); setMsg("Sequence saved."); setSteps([]); router.refresh();
  }
  async function queue(seqId: string, projectId: string | null) {
    if (!projectId) return setMsg("Attach this sequence to a project first (choose one when saving).");
    const { data: pc } = await sb.from("ts_project_candidates").select("candidate_id").eq("project_id", projectId); if (!pc?.length) return setMsg("That project has no shortlisted candidates yet.");
    const { data: u } = await sb.auth.getUser();
    const { error } = await sb.from("ts_sequence_sends").insert(pc.map((r) => ({ user_id: u.user!.id, sequence_id: seqId, candidate_id: r.candidate_id, step: 1, status: "queued" })));
    if (error) return setMsg(error.message); await sb.from("ts_sequences").update({ status: "active" }).eq("id", seqId); setMsg(`Queued ${pc.length} recipients. Connect a mailbox sender to deliver (see docs).`); router.refresh();
  }
  async function del(id: string) { await sb.from("ts_sequences").delete().eq("id", id); router.refresh(); }
  const stat = (id: string) => { const s = sends.filter((x) => x.sequence_id === id); const n = (k: string) => s.filter((x) => x.status === k).length; return { total: s.length, sent: n("sent") + n("opened") + n("replied"), opened: n("opened") + n("replied"), replied: n("replied") }; };

  return (<div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
    <div className="card space-y-4 p-6"><h2 className="font-display text-[18px] font-semibold">Sequence composer</h2>
      <div><label className="label">Role you’re hiring for</label><input className="input" value={f.role} onChange={(e) => setF({ ...f, role: e.target.value })} placeholder="Senior Backend Engineer" /></div>
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label">Company</label><input className="input" value={f.company} onChange={(e) => setF({ ...f, company: e.target.value })} /></div><div><label className="label">Sender name</label><input className="input" value={f.sender} onChange={(e) => setF({ ...f, sender: e.target.value })} /></div></div>
      <div><label className="label">Why it’s a great role (optional)</label><textarea className="input !h-auto py-3" rows={3} value={f.pitch} onChange={(e) => setF({ ...f, pitch: e.target.value })} /></div>
      <div><label className="label">Tone</label><select className="input" value={f.tone} onChange={(e) => setF({ ...f, tone: e.target.value })}><option value="friendly">Friendly</option><option value="professional">Professional</option><option value="direct">Direct</option></select></div>
      <button onClick={compose} disabled={busy || f.role.trim().length < 2} className="btn-primary w-full">{busy ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}Compose sequence</button>
      {msg && <p role="status" className="rounded-xl bg-brand-50 px-4 py-3 text-[13.5px] text-brand-700">{msg}</p>}
      <div className="border-t border-line pt-5"><h3 className="mb-3 font-display text-[16px] font-semibold">Your sequences</h3>
        {seqs.length === 0 ? <p className="text-[14px] text-muted">None yet.</p> : <ul className="space-y-3">{seqs.map((s) => { const st = stat(s.id); return (<li key={s.id} className="rounded-xl border border-line p-4"><div className="flex items-center justify-between"><div className="font-medium">{s.name}</div><span className="rounded-full bg-tint px-2 py-0.5 text-[11.5px] capitalize text-muted">{s.status}</span></div>
          <div className="mt-1 text-[12.5px] text-muted">{(s.steps as Step[]).length} steps · {st.total} recipients · {st.sent} sent · {st.opened} opened · {st.replied} replied</div>
          <div className="mt-3 flex gap-2"><button onClick={() => queue(s.id, s.project_id)} className="btn-ghost btn-sm"><Send size={14} />Queue recipients</button><button onClick={() => del(s.id)} className="btn-ghost btn-sm text-rose-600" aria-label="Delete"><Trash2 size={14} /></button></div></li>); })}</ul>}</div>
    </div>
    <div className="card p-6"><div className="mb-4 flex items-center justify-between"><h2 className="font-display text-[18px] font-semibold">Preview & edit</h2>{by && <span className="chip">{by === "gemini" ? "Written by Gemini" : "Template draft"}</span>}</div>
      {steps.length === 0 ? <p className="py-16 text-center text-[14.5px] text-muted">Compose a sequence to preview and edit each step here.</p> : <>
        <div className="space-y-4">{steps.map((s, i) => { const I = Icon[s.channel]; return (<div key={i} className="rounded-xl border border-line p-4"><div className="mb-2 flex items-center gap-2 text-[13px] font-medium"><I size={15} className="text-brand" />Step {i + 1} · {s.channel}<span className="ml-auto text-muted">+{s.delay_days}d</span></div>
          {s.channel === "email" && <input className="input mb-2 !h-9 text-[13.5px]" value={s.subject || ""} onChange={(e) => edit(i, { subject: e.target.value })} />}<textarea className="input !h-auto py-2.5 text-[13.5px]" rows={s.channel === "email" ? 7 : 3} value={s.body} onChange={(e) => edit(i, { body: e.target.value })} /></div>); })}</div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2"><input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Sequence name" /><select className="input" value={project} onChange={(e) => setProject(e.target.value)}><option value="">No project</option>{projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
        <button onClick={save} disabled={!ready} className="btn-dark mt-3 w-full"><Save size={15} />Save sequence</button></>}
    </div></div>);
}
