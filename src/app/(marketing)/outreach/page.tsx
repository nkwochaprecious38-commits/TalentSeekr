import type { Metadata } from "next";
import Link from "next/link";
import { ContactMock, SequenceMock, AnalyticsMock } from "@/components/marketing/Mocks";
import { TrustBar, Eyebrow, FeatureRow, CoreFeatures, CustomerCards, QuoteBlock, FAQ, CtaBand } from "@/components/marketing/Blocks";
import { OUTREACH_CORE } from "@/lib/content";
export const metadata: Metadata = { title: "AI Recruiting Outreach" };
export default function Page() {
  return (
    <>
      <section className="relative overflow-hidden pt-20 pb-16 text-center"><div className="grid-bg absolute inset-0 -z-10" /><div className="glow absolute inset-0 -z-10" />
        <div className="container-x"><div className="eyebrow mb-4">Outreach</div>
          <h1 className="h-display mx-auto max-w-[860px] text-[44px] md:text-[72px]">Turn cold outreach into real conversations</h1>
          <p className="lead mx-auto mt-6 max-w-[600px]">Chat your way to personalised, multi-channel sequences built on proven recruiting practices.</p>
          <Link href="/signup" className="btn-primary mt-8 h-12 px-7">Try for free</Link></div></section>
      <TrustBar />
      <section className="section"><div className="container-x">
        <Eyebrow n="01">pipeline</Eyebrow><h2 className="h-section max-w-[720px]">Reach every candidate with the right message</h2>
        <div className="mt-6 inline-flex rounded-full border border-line bg-white p-1 text-[14px]">{[["Contact data", "#features-one"], ["Sequences", "#features-two"], ["Analytics", "#features-three"]].map(([l, h]) => <a key={l} href={h} className="rounded-full px-5 py-1.5 text-muted hover:bg-brand-100 hover:text-brand-700">{l}</a>)}</div>
        <div id="features-one" className="scroll-mt-28"><FeatureRow eyebrow="Contact data" title="Unlock verified contact data for every profile" body="Get verified emails and phone numbers so you can reach top talent directly, and turn outreach into conversations." visual={<ContactMock />} /></div>
        <div id="features-two" className="scroll-mt-28"><FeatureRow flip eyebrow="Sequence composer" title="Proven sequences you refine with chat" body="The composer drafts multi-channel sequences from your intake notes and project context. Refine in plain English until it sounds right, then send." visual={<SequenceMock />} /></div>
        <div id="features-three" className="scroll-mt-28"><FeatureRow eyebrow="Sequence analytics" title="Optimise outreach based on what actually works" body="Track opens, replies, interest and bounces by step and channel. Ask the composer what has worked best and build it into your next sequence." visual={<AnalyticsMock />} /></div>
      </div></section>
      <QuoteBlock i={1} />
      <CoreFeatures n="02" title="Tools built to get more replies" items={OUTREACH_CORE} />
      <CustomerCards n="03" /><FAQ n="04" /><CtaBand title="Get more replies from the people worth hiring" />
    </>
  );
}
