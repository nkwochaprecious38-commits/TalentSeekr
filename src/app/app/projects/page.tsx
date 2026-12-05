import type { Metadata } from "next";
import Link from "next/link";
import { getCtx } from "@/lib/ctx";
import { SetupBanner, PageHead, Empty } from "@/components/app/Bits";
export const metadata: Metadata = { title: "Projects" };
export default async function Page() {
  const c = await getCtx();
  const { data } = c.ready ? await c.sb.from("ts_projects").select("id, name, query, created_at, project_candidates:ts_project_candidates(count)").order("created_at", { ascending: false }) : { data: null };
  return (<>{!c.ready && <SetupBanner />}<PageHead title="Projects" sub="Every req, its shortlist and its status." action={<Link href="/app/search" className="btn-primary">New search</Link>} />
    {data?.length ? <div className="grid gap-4 md:grid-cols-2">{data.map((p: any) => <Link key={p.id} href={`/app/projects/${p.id}`} className="card p-6 transition hover:-translate-y-0.5 hover:shadow-pop"><h3 className="font-display text-[18px] font-semibold">{p.name}</h3><p className="mt-1 line-clamp-2 text-[14px] text-muted">{p.query}</p><div className="mt-4 flex justify-between text-[13px] text-muted"><span>{p.project_candidates?.[0]?.count ?? 0} candidates</span><span>{new Date(p.created_at).toLocaleDateString()}</span></div></Link>)}</div> : <Empty title="No projects yet" body="Shortlist a candidate from any search and a project is created for you." action={<Link href="/app/search" className="btn-primary btn-sm">Start a search</Link>} />}</>);
}
