import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroPrompt, IntakeMock, SearchMock, SequenceMock, AgentsMock } from "@/components/marketing/Mocks";
import { TrustBar, Eyebrow, FeatureRow, CustomerCards, Enterprise, FAQ, IntegrationsGrid, CtaBand } from "@/components/marketing/Blocks";
import { HOME_FEATURES as F, AGENT_POINTS } from "@/lib/content";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden pt-16 pb-20 text-center md:pt-24">
        <div className="grid-bg absolute inset-0 -z-10" /><div className="glow absolute inset-0 -z-10" />
        <div className="container-x">
          <Link href="/signup" className="chip mx-auto mb-7 hover:border-brand/40"><span className="h-1.5 w-1.5 rounded-full bg-brand" />Agents are live — meet your 24/7 sourcer <ArrowRight size={13} /></Link>
          <h1 className="h-display mx-auto max-w-[900px] text-[48px] md:text-[84px]">Win the talent war</h1>
          <p className="lead mx-auto mt-6 max-w-[640px]">Landing the right hire is harder than ever. TalentSeekr is the <b className="text-ink">AI recruiting platform</b> that learns how you search, so you source better talent, faster.</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"><Link href="/signup" className="btn-primary h-12 px-7 text-[15.5px]">Try for free</Link><Link href="/demo" className="btn-ghost h-12 px-7 text-[15.5px]">Book a demo</Link></div>
          <div className="mx-auto mt-10 flex max-w-[640px] flex-wrap justify-center gap-x-8 gap-y-2 text-[13.5px] text-muted"><span><b className="text-ink">66%</b> of fast-growing AI startups hire with us</span><span><b className="text-ink">80+</b> public enterprises</span><span><b className="text-ink">500+</b> staffing agencies</span></div>
          <p className="mt-14 mb-5 font-mono text-[12px] uppercase tracking-[0.12em] text-soft">try it out or scroll down</p>
          <div className="animate-floaty"><HeroPrompt /></div>
        </div>
      </section>
      <TrustBar />

      <section className="section" id="features"><div className="container-x">
        <Eyebrow n="01">features</Eyebrow>
        <h2 className="h-section max-w-[700px]">Sourcing from kickoff to candidate</h2>
        <div className="mt-6 inline-flex rounded-full border border-line bg-white p-1 text-[14px]">{[["Align", "#features-1"], ["Search", "#features-2"], ["Engage", "#features-3"]].map(([l, h]) => <a key={l} href={h} className="rounded-full px-5 py-1.5 text-muted transition hover:bg-brand-100 hover:text-brand-700">{l}</a>)}</div>
        <div id="features-1" className="scroll-mt-28"><FeatureRow {...F.align} visual={<IntakeMock />} /></div>
        <div id="features-2" className="scroll-mt-28"><FeatureRow {...F.search} flip visual={<SearchMock />} /></div>
        <div id="features-3" className="scroll-mt-28"><FeatureRow {...F.engage} visual={<SequenceMock />} /></div>
      </div></section>

      <section className="section border-y border-line bg-white"><div className="container-x">
        <Eyebrow n="02">AI agents</Eyebrow>
        <h2 className="h-section max-w-[700px]">Always-on sourcing that you control</h2>
        <div className="mt-12"><AgentsMock /></div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {AGENT_POINTS.map((a, i) => <div key={a.t} className="card p-7"><div className="mb-4 font-mono text-[12px] text-brand">0{i + 1}</div><h3 className="h-card !text-[21px]">{a.t}</h3><p className="mt-3 text-[15px] leading-relaxed text-muted">{a.d}</p></div>)}
        </div>
        <div className="mt-8 text-center"><Link href="/agents" className="btn-ghost">Explore agents <ArrowRight size={15} /></Link></div>
      </div></section>

      <IntegrationsGrid n="03" />
      <CustomerCards n="04" />
      <Enterprise n="05" />
      <FAQ n="06" />
      <CtaBand title="The future of recruiting starts with TalentSeekr" sub="Try TalentSeekr for free and explore AI-powered search today." />
    </>
  );
}
