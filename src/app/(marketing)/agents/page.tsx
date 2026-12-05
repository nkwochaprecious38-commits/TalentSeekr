import type { Metadata } from "next";
import Link from "next/link";
import { AgentsMock } from "@/components/marketing/Mocks";
import { TrustBar, Eyebrow, CoreFeatures, CustomerCards, QuoteBlock, Enterprise, FAQ, CtaBand, StatsRow } from "@/components/marketing/Blocks";
import { AGENT_CORE, AGENT_PILLARS, STATS } from "@/lib/content";
export const metadata: Metadata = { title: "AI Sourcing Agents" };
export default function Page() {
  return (
    <>
      <section className="relative overflow-hidden pt-20 pb-16 text-center"><div className="grid-bg absolute inset-0 -z-10" /><div className="glow absolute inset-0 -z-10" />
        <div className="container-x"><div className="eyebrow mb-4">Agents</div>
          <h1 className="h-display mx-auto max-w-[860px] text-[44px] md:text-[72px]">Your 24/7 sourcing partner</h1>
          <p className="lead mx-auto mt-6 max-w-[600px]">Hand your manual sourcing to TalentSeekr Agents and scale your team’s recruiting capacity.</p>
          <Link href="/signup" className="btn-primary mt-8 h-12 px-7">Try for free</Link>
          <div className="mx-auto mt-14 max-w-[920px] animate-floaty"><AgentsMock /></div></div></section>
      <TrustBar />
      <section className="section"><div className="container-x">
        <Eyebrow n="01">Meet TalentSeekr Agents</Eyebrow><h2 className="h-section max-w-[760px]">Built to think like a world-class sourcing partner</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2">{AGENT_PILLARS.map(([t, d], i) => <div key={t} className="card p-8"><div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-brand-100 font-mono text-brand">0{i + 1}</div><h3 className="h-card">{t}</h3><p className="mt-3 text-[15.5px] leading-relaxed text-muted">{d}</p></div>)}</div>
        <div className="mt-10"><StatsRow stats={STATS} /></div>
      </div></section>
      <QuoteBlock i={3} /><QuoteBlock i={4} dark />
      <CoreFeatures n="02" title="Everything your team of Agents handles for you" items={AGENT_CORE} />
      <QuoteBlock i={2} />
      <Enterprise n="03" /><CustomerCards n="04" /><FAQ n="05" />
      <CtaBand title="Put an agent on your next req" sub="Calibrate in minutes. Review shortlists over coffee." />
    </>
  );
}
