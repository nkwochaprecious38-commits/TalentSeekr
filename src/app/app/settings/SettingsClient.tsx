"use client";
import { useState } from "react";
import { Upload, FileText, Trash2, Copy } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
export default function SettingsClient({ ready, userId, email, profile }: { ready: boolean; userId: string; email: string; profile: { full_name: string; company: string; referral: string } }) {
  const sb = createClient(); const [p, setP] = useState(profile); const [pw, setPw] = useState(""); const [msg, setMsg] = useState(""); const [files, setFiles] = useState<{ name: string }[] | null>(null);
  async function saveProfile() { const { error } = await sb.from("ts_profiles").update({ full_name: p.full_name, company: p.company }).eq("id", userId); await sb.auth.updateUser({ data: { full_name: p.full_name, company: p.company } }); setMsg(error ? error.message : "Profile saved."); }
  async function changePw() { if (pw.length < 8) return setMsg("Password must be at least 8 characters."); const { error } = await sb.auth.updateUser({ password: pw }); setMsg(error ? error.message : "Password updated."); setPw(""); }
  async function load() { const { data, error } = await sb.storage.from("ts-uploads").list(userId); if (error) return setMsg(/not found|bucket/i.test(error.message) ? "File storage isn't set up yet — run the Supabase migration." : error.message); setFiles(data ?? []); }
  async function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]; if (!f) return; if (f.size > 10 * 1024 * 1024) return setMsg("Max file size is 10 MB.");
    const { error } = await sb.storage.from("ts-uploads").upload(`${userId}/${Date.now()}-${f.name.replace(/[^\w.\-]/g, "_")}`, f); setMsg(error ? (/not found|bucket/i.test(error.message) ? "File storage isn't set up yet — run the Supabase migration." : error.message) : "Uploaded."); if (!error) load(); e.target.value = "";
  }
  async function remove(n: string) { await sb.storage.from("ts-uploads").remove([`${userId}/${n}`]); load(); }
  return (<div className="grid gap-6 lg:grid-cols-2">
    {msg && <div role="status" className="rounded-xl bg-brand-50 px-4 py-3 text-[14px] text-brand-700 lg:col-span-2">{msg}</div>}
    <div className="card space-y-4 p-6"><h2 className="font-display text-[18px] font-semibold">Profile</h2><div><label className="label">Email</label><input className="input bg-tint" value={email} disabled /></div>
      <div><label className="label">Full name</label><input className="input" value={p.full_name} onChange={(e) => setP({ ...p, full_name: e.target.value })} /></div><div><label className="label">Company</label><input className="input" value={p.company} onChange={(e) => setP({ ...p, company: e.target.value })} /></div>
      <button onClick={saveProfile} className="btn-primary">Save changes</button></div>
    <div className="space-y-6"><div className="card space-y-4 p-6"><h2 className="font-display text-[18px] font-semibold">Password</h2><input type="password" className="input" placeholder="New password (8+ characters)" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" /><button onClick={changePw} className="btn-dark">Update password</button></div>
      <div className="card p-6"><h2 className="font-display text-[18px] font-semibold">Referral code</h2><p className="mt-1 text-[13.5px] text-muted">Share this code with other recruiters.</p><div className="mt-3 flex items-center gap-2"><code className="flex-1 rounded-xl bg-tint px-4 py-2.5 font-mono text-[14px]">{profile.referral || "—"}</code><button onClick={() => navigator.clipboard.writeText(profile.referral)} className="btn-ghost btn-sm" aria-label="Copy"><Copy size={14} /></button></div></div></div>
    <div className="card p-6 lg:col-span-2"><div className="flex items-center justify-between"><div><h2 className="font-display text-[18px] font-semibold">Files</h2><p className="text-[13.5px] text-muted">Upload job descriptions, intake notes or candidate lists (private to you).</p></div>
      <label className="btn-ghost btn-sm cursor-pointer"><Upload size={14} />Upload<input type="file" className="hidden" onChange={upload} disabled={!ready} /></label></div>
      <button onClick={load} className="mt-3 text-[13px] text-brand">Refresh list</button>
      {files && (files.length ? <ul className="mt-3 divide-y divide-line">{files.map((f) => <li key={f.name} className="flex items-center justify-between py-2.5 text-[14px]"><span className="flex items-center gap-2"><FileText size={15} className="text-muted" />{f.name}</span><button onClick={() => remove(f.name)} aria-label="Delete" className="text-soft hover:text-rose-600"><Trash2 size={15} /></button></li>)}</ul> : <p className="mt-3 text-[14px] text-muted">No files yet.</p>)}</div></div>);
}
