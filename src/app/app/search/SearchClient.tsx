"use client";
import Link from "next/link";
import { useState } from "react";
import { Search as SearchIcon, Loader2, Sparkles, X, Plus, Mail, Phone, Check, Star, MapPin, ChevronDown } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Avatar } from "@/components/marketing/Mocks";
import type { Filters, Scored, SearchResponse } from "@/lib/types";

const EXAMPLES = ["Senior backend engineers in Lagos or Nairobi, fintech, 6+ years", "Product designers in London with Figma and design systems", "Data scientists in Toronto with Python and machine learning", "Sales managers in San Francisco, SaaS, 8+ years"];
const fitCls = (f: string) => f === "Potential Fit" ? "bg-emerald-50 text-emerald-700" : f === "Good Match" ? "bg-amber-50 text-amber-700" : "bg-rose-50 text-rose-700";

export default function SearchClient({ ready }: { ready: boolean }) {
  const sb = createClient();
  const [q, setQ] = useState(""); const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [data, setData] = useState<SearchResponse | null>(null);
  const [open, setOpen] = useState<string | null>(null); const [saved, setSaved] = useState<Record<string, boolean>>({}); const [projectId, setProjectId] = useState<string | null>(null);
  const [contacts, setContacts] = useState<Record<string, { email: string; phone: string }>>({}); const [msg, setMsg] = useState("");

  async function run(query = q, filters?: Filters) {
    if (query.trim().length < 2) return; setBusy(true); setErr(""); setMsg(""); setProjectId(null); setSaved({});
    const r = await fetch("/api/search", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ query, filters }) });
    const j = await r.json().catch(() => ({})); setBusy(false);
    if (!r.ok) { setErr(j.error || "Search failed."); return; } setData(j);
  }
  function removeChip(k: keyof Filters, v: string) {
    if (!data) return; const f = { ...data.filters } as any;
    if (Array.isArray(f[k])) f[k] = f[k].filter((x: string) => x !== v); else f[k] = null; run(q, f);
  }
  async function ensureProject() {
    if (projectId) return projectId;
    const { data: u } = await sb.auth.getUser();
    const { data: p, error } = await sb.from("ts_projects").insert({ user_id: u.user!.id, name: q.slice(0, 60) || "Untitled project", query: q, filters: data?.filters }).select("id").single();
    if (error) throw error; setProjectId(p.id); return p.id as string;
  }
  async function shortlist(c: Scored) {
    setMsg("");
    try {
      const pid = await ensureProject(); const { data: u } = await sb.auth.getUser();
      const { error } = await sb.from("ts_project_candidates").upsert({ user_id: u.user!.id, project_id: pid, candidate_id: c.id, score: c.score, notes: c.reasons.join(" · "), status: "shortlisted" }, { onConflict: "project_id,candidate_id" });
      if (error) throw error; setSaved((s) => ({ ...s, [c.id]: true }));
    } catch (e: any) { setMsg(/does not exist|schema cache/i.test(e?.message || "") ? "Run the Supabase migration to save shortlists." : e?.message || "Could not save."); }
  }
  async function reveal(c: Scored) {
    setMsg(""); const { data: rows, error } = await sb.rpc("ts_reveal_contact", { p_candidate: c.id });
    if (error) { setMsg(/credit_limit/.test(error.message) ? "You’re out of contact credits for this plan. Upgrade on the Billing page." : /does not exist|schema cache|Could not find/i.test(error.message) ? "Contact reveal needs the database migration (supabase/migrations/001_ts_schema.sql)." : error.message); return; }
    const row = Array.isArray(rows) ? rows[0] : rows; setContacts((m) => ({ ...m, [c.id]: { email: row.email, phone: row.phone } }));
  }

  const chips: [keyof Filters, string][] = data ? [...data.filters.titles.map((v) => ["titles", v] as [keyof Filters, string]), ...data.filters.locations.map((v) => ["locations", v] as [keyof Filters, string]), ...data.filters.skills.map((v) => ["skills", v] as [keyof Filters, string]), ...data.filters.industries.map((v) => ["industries", v] as [keyof Filters, string]), ...(data.filters.seniority ? [["seniority", data.filters.seniority] as [keyof Filters, string]] : []), ...(data.filters.minYears ? [["minYears", `${data.filters.minYears}+ yrs`] as [keyof Filters, string]] : [])] : [];

  return (
    <div>
      <form onSubmit={(e) => { e.preventDefault(); run(); }} className="card p-4">
        <div className="flex items-center gap-3"><SearchIcon className="ml-2 shrink-0 text-brand" size={20} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. senior backend engineers in Lagos, fintech, 6+ years" className="h-12 flex-1 bg-transparent text-[16px] outline-none placeholder:text-soft" aria-label="Search brief" maxLength={500} />
          <button className="btn-primary" disabled={busy || q.trim().length < 2}>{busy ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}Search</button></div>
      </form>
      {!data && !busy && <div className="mt-5 flex flex-wrap gap-2">{EXAMPLES.map((e) => <button key={e} onClick={() => { setQ(e); run(e); }} className="chip hover:border-brand/40 hover:text-ink">{e}</button>)}</div>}
      {err && <div role="alert" className="mt-5 rounded-2xl bg-rose-50 p-4 text-[14px] text-rose-700">{err} {/Upgrade/i.test(err) && <Link href="/app/billing" className="font-medium underline">See plans</Link>}</div>}
      {busy && <div className="mt-10 grid place-items-center text-muted"><Loader2 className="animate-spin text-brand" /><p className="mt-3 text-[14px]">Understanding your brief and ranking candidates…</p></div>}
      {data && !busy && (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_300px]">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {chips.map(([k, v]) => <span key={k + v} className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 py-1 pl-3 pr-2 text-[13px] font-medium text-brand-700">{v}<button onClick={() => removeChip(k, v.replace(/\+ yrs/, ""))} aria-label={`Remove ${v}`}><X size={13} /></button></span>)}
              <span className="ml-auto text-[13px] text-muted">{data.total} matches · {data.parsedBy === "gemini" ? "Gemini-parsed" : "rule-parsed"}{data.dataSource === "sample" && " · sample data"}</span></div>
            {msg && <div className="mb-4 rounded-xl bg-amber-50 px-4 py-3 text-[13.5px] text-amber-900">{msg}</div>}
            {data.results.length === 0 && <div className="card p-10 text-center text-muted">No matches. Try removing a filter or broadening your brief.</div>}
            <div className="space-y-3">{data.results.map((c) => (
              <div key={c.id} className="card overflow-hidden transition hover:border-brand/40">
                <div className="flex items-center gap-3 p-4">
                  <Avatar name={c.full_name} size={44} />
                  <button className="min-w-0 flex-1 text-left" onClick={() => setOpen(open === c.id ? null : c.id)}><div className="flex flex-wrap items-center gap-2"><span className="font-medium">{c.full_name}</span><span className={`rounded-full px-2 py-0.5 text-[11.5px] font-medium ${fitCls(c.fit)}`}>{c.fit}</span></div><div className="truncate text-[13.5px] text-muted">{c.headline}</div><div className="mt-0.5 flex items-center gap-1 text-[12.5px] text-soft"><MapPin size={12} />{c.location} · {c.years_experience} yrs</div></button>
                  <div className="hidden w-16 sm:block"><div className="text-right text-[15px] font-semibold">{c.score}%</div><div className="mt-1 h-1.5 rounded-full bg-tint"><div className="h-1.5 rounded-full bg-brand" style={{ width: `${c.score}%` }} /></div></div>
                  <button onClick={() => shortlist(c)} disabled={!ready || saved[c.id]} className={`btn btn-sm ${saved[c.id] ? "bg-emerald-50 text-emerald-700" : "btn-ghost"}`}>{saved[c.id] ? <><Check size={14} />Saved</> : <><Plus size={14} />Shortlist</>}</button>
                  <ChevronDown size={16} className={`hidden text-soft transition sm:block ${open === c.id ? "rotate-180" : ""}`} />
                </div>
                {open === c.id && (
                  <div className="border-t border-line bg-tint/50 p-5 text-[14px]">
                    <p className="flex gap-2 leading-relaxed text-ink/80"><Sparkles size={16} className="mt-0.5 shrink-0 text-brand" />{c.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">{c.skills.map((s) => <span key={s} className="chip !py-0.5">{s}</span>)}</div>
                    <div className="mt-4"><div className="mb-1.5 text-[12px] font-medium uppercase tracking-wider text-muted">Why they match</div><ul className="space-y-1">{c.reasons.map((r) => <li key={r} className="flex gap-2 text-ink/80"><Check size={14} className="mt-1 shrink-0 text-emerald-500" />{r}</li>)}</ul></div>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      {contacts[c.id] ? <><span className="flex items-center gap-1.5"><Mail size={14} className="text-brand" />{contacts[c.id].email}</span><span className="flex items-center gap-1.5"><Phone size={14} className="text-brand" />{contacts[c.id].phone}</span></> : <button onClick={() => reveal(c)} disabled={!ready} className="btn-ghost btn-sm"><Star size={14} />Reveal contact (1 credit)</button>}
                    </div>
                  </div>)}
              </div>))}</div>
            {projectId && <Link href={`/app/projects/${projectId}`} className="btn-dark mt-6">Open project →</Link>}
          </div>
          <aside className="space-y-4">
            <div className="card p-5"><h3 className="mb-3 font-display text-[16px] font-semibold">Talent insights</h3>
              <div className="mb-1 text-[12px] font-medium uppercase tracking-wider text-muted">Locations</div>{data.insights.locations.map(([l, n]) => <Bar key={l} l={l} n={n} max={data.insights.locations[0]?.[1] || 1} />)}
              <div className="mb-1 mt-4 text-[12px] font-medium uppercase tracking-wider text-muted">Top skills</div>{data.insights.skills.slice(0, 6).map(([l, n]) => <Bar key={l} l={l} n={n} max={data.insights.skills[0]?.[1] || 1} />)}
              <div className="mt-4 flex justify-between text-[13px]"><span className="text-muted">Avg. tenure</span><b>{data.insights.avgTenure} yrs</b></div></div>
          </aside>
        </div>)}
    </div>
  );
}
const Bar = ({ l, n, max }: { l: string; n: number; max: number }) => (<div className="mb-1.5 flex items-center gap-2 text-[12.5px]"><span className="w-24 truncate text-muted">{l}</span><div className="h-2 flex-1 rounded-full bg-tint"><div className="h-2 rounded-full bg-brand" style={{ width: `${(n / max) * 100}%` }} /></div><span className="w-6 text-right">{n}</span></div>);
