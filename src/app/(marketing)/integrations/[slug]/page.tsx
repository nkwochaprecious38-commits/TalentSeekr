import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { INTEGRATIONS } from "@/lib/content";
import { CtaBand, FAQ, IntegrationsGrid } from "@/components/marketing/Blocks";
export function generateStaticParams() { return INTEGRATIONS.map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const c = INTEGRATIONS.find((x) => x.slug === slug); return { title: c ? `${c.name} integration` : "Integration" }; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const i = INTEGRATIONS.find((x) => x.slug === slug); if (!i) notFound();
  return (<>
    <section className="relative overflow-hidden pt-20 pb-14 text-center"><div className="grid-bg absolute inset-0 -z-10" /><div className="glow absolute inset-0 -z-10" />
      <div className="container-x"><div className="mx-auto mb-6 flex items-center justify-center gap-4"><span className="grid h-16 w-16 place-items-center rounded-2xl bg-navy font-display text-xl font-bold text-white">T</span><span className="text-2xl text-soft">+</span><span className="grid h-16 w-16 place-items-center rounded-2xl border border-line bg-white font-display text-xl font-bold text-navy">{i.name[0]}</span></div>
        <div className="eyebrow mb-3">{i.kind} integration</div><h1 className="h-display mx-auto max-w-[820px] text-[42px] md:text-[64px]">TalentSeekr + {i.name}</h1><p className="lead mx-auto mt-5 max-w-[560px]">{i.blurb}</p>
        <div className="mt-8 flex justify-center gap-3"><Link href="/signup" className="btn-primary">Try for free</Link><Link href="/demo" className="btn-ghost">Talk to sales</Link></div></div></section>
    <section className="section"><div className="container-x grid gap-5 md:grid-cols-3">
      {[["One-click export", `Send shortlisted profiles into ${i.name} with the fields your team already uses.`], ["Stay in sync", "Candidate status and notes flow back so recruiters and hiring managers see one truth."], ["No duplicate work", "Existing records are matched before anything is created, keeping your data clean."]].map(([t, d]) => <div key={t} className="card p-7"><Check className="mb-4 text-brand" /><h3 className="h-card !text-[21px]">{t}</h3><p className="mt-3 text-[15px] text-muted leading-relaxed">{d}</p></div>)}
    </div>
    <p className="container-x mt-8 text-[13.5px] text-muted">Availability: ATS/CRM connections are enabled per workspace on the Business plan. CSV export is available on every paid plan.</p></section>
    <IntegrationsGrid /><FAQ /><CtaBand title={`Connect ${i.name} today`} />
  </>);
}
