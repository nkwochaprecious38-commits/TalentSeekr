import type { Metadata } from "next";
import Link from "next/link";
import { getCtx } from "@/lib/ctx";
import { PageHead, SetupBanner, Empty } from "@/components/app/Bits";
import { buildInsights } from "@/lib/search";
export const metadata: Metadata = { title: "Insights" };
export default async function Page() {
  const c = await getCtx(); const allowed = c.plan === "growth" || c.plan === "business";
  if (!allowed) return (<><PageHead title="Insights" sub="Live market view of your shortlists." /><Empty title="Talent Insights is on Growth and Business" body="Upgrade to see locations, skills, seniority and tenure across everything you’ve shortlisted." action={<Link href="/app/billing" className="btn-primary btn-sm">View plans</Link>} /></>);
  const { data } = c.ready ? await c.sb.from("ts_project_candidates").select("candidates:ts_candidates(location, skills, seniority, years_experience)") : { data: null };
  const cands = (data ?? []).map((r: any) => r.candidates).filter(Boolean); const ins = buildInsights(cands as any);
  const Bars = ({ rows }: { rows: [string, number][] }) => <div className="space-y-2.5">{rows.map(([l, n]) => <div key={l} className="flex items-center gap-3 text-[13.5px]"><span className="w-28 truncate text-muted">{l}</span><div className="h-2.5 flex-1 rounded-full bg-tint"><div className="h-2.5 rounded-full bg-brand" style={{ width: `${(n / (rows[0]?.[1] || 1)) * 100}%` }} /></div><span className="w-6 text-right font-medium">{n}</span></div>)}</div>;
  return (<>{!c.ready && <SetupBanner />}<PageHead title="Insights" sub={`Across ${cands.length} shortlisted candidates.`} />
    {cands.length === 0 ? <Empty title="Nothing to analyse yet" body="Shortlist candidates and your market map will appear here." action={<Link href="/app/search" className="btn-primary btn-sm">Start a search</Link>} /> :
      <div className="grid gap-5 md:grid-cols-3"><div className="card p-6"><h3 className="mb-4 font-display font-semibold">Locations</h3><Bars rows={ins.locations} /></div><div className="card p-6"><h3 className="mb-4 font-display font-semibold">Top skills</h3><Bars rows={ins.skills} /></div><div className="card p-6"><h3 className="mb-4 font-display font-semibold">Seniority</h3><Bars rows={ins.seniority} /><div className="mt-5 flex justify-between border-t border-line pt-4 text-[14px]"><span className="text-muted">Avg. tenure</span><b>{ins.avgTenure} yrs</b></div></div></div>}</>);
}
