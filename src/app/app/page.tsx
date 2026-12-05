import Link from "next/link";
import { Search, Send, Bot, FolderKanban, ArrowRight } from "lucide-react";
import { getCtx } from "@/lib/ctx";
import { SetupBanner, PageHead, Meter, Empty } from "@/components/app/Bits";

export default async function Dashboard() {
  const c = await getCtx();
  const name = (c.user.user_metadata?.full_name as string | undefined)?.split(" ")[0] || "there";
  const [projects, notes, agents, seqs] = c.ready ? await Promise.all([
    c.sb.from("ts_projects").select("id, name, created_at").order("created_at", { ascending: false }).limit(5),
    c.sb.from("ts_notifications").select("id, title, body, read, created_at").order("created_at", { ascending: false }).limit(5),
    c.sb.from("ts_agents").select("id", { count: "exact", head: true }),
    c.sb.from("ts_sequences").select("id", { count: "exact", head: true }),
  ]) : [null, null, null, null];
  const stats: [string, number | string, any][] = [["Searches this month", c.month.search ?? 0, Search], ["Projects", projects?.data?.length ?? 0, FolderKanban], ["Agents", agents?.count ?? 0, Bot], ["Sequences", seqs?.count ?? 0, Send]];
  return (<>
    {!c.ready && <SetupBanner />}
    <PageHead title={`Hi ${name} 👋`} sub="Here’s what’s happening in your workspace." action={<Link href="/app/search" className="btn-primary"><Search size={16} />New search</Link>} />
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{stats.map(([l, v, I]) => <div key={l} className="card p-5"><I size={18} className="mb-3 text-brand" /><div className="font-display text-3xl font-semibold">{v}</div><div className="text-[13px] text-muted">{l}</div></div>)}</div>
    <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-6">
        <div className="card p-6"><div className="mb-4 flex items-center justify-between"><h2 className="font-display text-[18px] font-semibold">Recent projects</h2><Link href="/app/projects" className="flex items-center gap-1 text-[13.5px] text-brand">View all <ArrowRight size={14} /></Link></div>
          {projects?.data?.length ? <ul className="divide-y divide-line">{projects.data.map((p: any) => <li key={p.id}><Link href={`/app/projects/${p.id}`} className="flex justify-between py-3 text-[14.5px] hover:text-brand"><span>{p.name}</span><span className="text-muted">{new Date(p.created_at).toLocaleDateString()}</span></Link></li>)}</ul> : <Empty title="No projects yet" body="Run a search and save the best matches to a project." action={<Link href="/app/search" className="btn-ghost btn-sm">Start a search</Link>} />}</div>
        <div className="card p-6"><h2 className="mb-4 font-display text-[18px] font-semibold">Notifications</h2>
          {notes?.data?.length ? <ul className="space-y-3">{notes.data.map((n: any) => <li key={n.id} className="flex gap-3"><span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${n.read ? "bg-line" : "bg-brand"}`} /><div><div className="text-[14.5px] font-medium">{n.title}</div><div className="text-[13px] text-muted">{n.body}</div></div></li>)}</ul> : <p className="text-[14px] text-muted">You’re all caught up.</p>}</div>
      </div>
      <div className="space-y-6">
        <div className="card space-y-5 p-6"><div className="flex items-center justify-between"><h2 className="font-display text-[18px] font-semibold">Usage</h2><span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase text-brand-700">{c.info.name}</span></div>
          <Meter label="Searches" used={c.month.search ?? 0} limit={c.info.searches} /><Meter label="Contact credits" used={c.used.contact_credit ?? 0} limit={c.info.contactCredits} /><Meter label="Export credits" used={c.month.export ?? 0} limit={c.info.exportCredits} />
          {c.plan === "free" && <Link href="/app/billing" className="btn-primary w-full">Upgrade plan</Link>}</div>
        <div className="card bg-navy p-6 text-white"><Bot className="mb-3 text-[#b9a3f2]" /><h3 className="font-display text-[18px] font-semibold">Put an agent on it</h3><p className="mt-2 text-[14px] text-white/65">Describe a role once. Your agent searches daily and queues the best profiles for review.</p><Link href="/app/agents" className="btn mt-4 bg-white text-navy">Create an agent</Link></div>
      </div>
    </div>
  </>);
}
