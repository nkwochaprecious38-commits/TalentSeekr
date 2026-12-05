import type { Metadata } from "next";
import { CustomerCards, CtaBand, QuoteBlock, StatsRow } from "@/components/marketing/Blocks";
import { STATS } from "@/lib/content";
export const metadata: Metadata = { title: "Customer stories" };
export default function Page() {
  return (<>
    <section className="pt-20 pb-6 text-center"><div className="container-x"><div className="eyebrow mb-4">customers</div><h1 className="h-display mx-auto max-w-[820px] text-[44px] md:text-[68px]">Teams that out-source the competition</h1><p className="lead mx-auto mt-6 max-w-[580px]">From two-person talent teams to enterprise recruiting orgs, see how people hire faster with TalentSeekr.</p></div></section>
    <section className="py-10"><div className="container-x"><StatsRow stats={STATS} /></div></section>
    <CustomerCards title="Customer stories" /><QuoteBlock i={0} /><CtaBand title="Write your own success story" />
  </>);
}
