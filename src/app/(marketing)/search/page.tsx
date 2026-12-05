import type { Metadata } from "next";
import Link from "next/link";
import { SearchMock, AutopilotMock, InsightsMock } from "@/components/marketing/Mocks";
import { TrustBar, Eyebrow, FeatureRow, CoreFeatures, CustomerCards, QuoteBlock, FAQ, CtaBand } from "@/components/marketing/Blocks";
import { SEARCH_CORE } from "@/lib/content";
export const metadata: Metadata = { title: "AI Candidate Search" };
export default function Page() {
  return (
    <>
      <section className="relative overflow-hidden pt-20 pb-16 text-center"><div className="grid-bg absolute inset-0 -z-10" /><div className="glow absolute inset-0 -z-10" />
        <div className="container-x"><div className="eyebrow mb-4">Candidate search</div>
          <h1 className="h-display mx-auto max-w-[860px] text-[44px] md:text-[72px]">The most powerful AI candidate search</h1>
          <p className="lead mx-auto mt-6 max-w-[600px]">TalentSeekr understands your brief, configures the filters for you and supports full natural-language search.</p>
          <Link href="/signup" className="btn-primary mt-8 h-12 px-7">Try for free</Link></div></section>
      <TrustBar />
      <section className="section"><div className="container-x">
        <Eyebrow n="01">discovery</Eyebrow><h2 className="h-section max-w-[700px]">One search to discover the right candidates</h2>
        <div className="mt-6 inline-flex rounded-full border border-line bg-white p-1 text-[14px]">{[["Candidate Search", "#features-one"], ["Autopilot", "#features-two"], ["Insights", "#features-three"]].map(([l, h]) => <a key={l} href={h} className="rounded-full px-5 py-1.5 text-muted hover:bg-brand-100 hover:text-brand-700">{l}</a>)}</div>
        <div id="features-one" className="scroll-mt-28"><FeatureRow eyebrow="Built for speed and scale" title="Search across every connected source at once" body="TalentSeekr brings talent data together so you can run sourcing across industries, roles and locations in one place — without switching tabs or tools." visual={<SearchMock />} cta="Start searching" /></div>
        <div id="features-two" className="scroll-mt-28"><FeatureRow flip eyebrow="Autopilot" title="Evaluate and stack-rank profiles by your criteria" body="Autopilot scores up to 5,000 profiles against your brief to reveal the best matches. Reach out only to strong fits and save hours of manual review." visual={<AutopilotMock />} /></div>
        <div id="features-three" className="scroll-mt-28"><FeatureRow eyebrow="AI-powered talent insights" title="Understand your talent market map" body="Turn results into a live view of the market: where candidates are, which skills dominate, how long people stay. Plan hiring with data." visual={<InsightsMock />} /></div>
      </div></section>
      <QuoteBlock i={0} />
      <CoreFeatures n="02" title="Everything you need to find your next hire" items={SEARCH_CORE} />
      <CustomerCards n="03" title="How recruiting teams win with TalentSeekr" />
      <FAQ n="04" /><CtaBand title="Find your next hire in one prompt" />
    </>
  );
}
