import type { Metadata } from "next";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { PricingCards, TrustBar, FAQ, CtaBand } from "@/components/marketing/Blocks";
import { ATS_LIST, CRM_LIST } from "@/lib/content";
export const metadata: Metadata = { title: "Pricing" };

const Y = true, N = false;
const rows: [string, string, (string | boolean)[]][] = [
  ["Workplace", "", []],
  ["Included seats", "", ["1 seat", "1 seat", "Up to 5 seats", "Custom"]],
  ["Active projects", "Each project includes unlimited searches and shortlists.", ["Trial", "Unlimited", "Unlimited", "Unlimited"]],
  ["Collaboration", "", [N, N, Y, Y]], ["Admin seats", "Admins can see billing and activity.", [N, N, Y, Y]], ["Hiring-manager seats", "Invite hiring managers to review shortlists.", [N, N, N, Y]],
  ["Search", "", []],
  ["Searches", "", ["10 / month", "Unlimited", "Unlimited", "Unlimited"]], ["AI search builder", "No Booleans needed — TalentSeekr writes the query.", [Y, Y, Y, Y]], ["AI filters", "Ask for “top companies in cybersecurity” and let AI build the list.", [Y, Y, Y, Y]],
  ["Talent Insights", "Live market view of your results.", [N, N, Y, Y]], ["Search help", "Same-day help from support.", [N, Y, Y, Y]], ["Network sourcing", "", [N, N, N, Y]],
  ["Profile data", "", []],
  ["Smart profiles", "", [Y, Y, Y, Y]], ["AI spotlight", "See why a candidate matches your search.", [Y, Y, Y, Y]],
  ["Contact data", "", []],
  ["Contact credits", "Used only for email and phone info.", ["5 (one-off)", "500/month", "1,500/seat/month", "Unlimited"]], ["Personal email (1 credit)", "", [Y, Y, Y, Y]], ["Professional email", "", [Y, Y, Y, Y]], ["Phone numbers (3 credits)", "", [N, Y, Y, Y]],
  ["CRM, ATS & exports", "", []],
  ["Export limit", "", ["0", "500/month", "1,500/seat/month", "Custom"]], ["Bulk export", "", ["—", "100 per export", "250 per export", "Up to 500 per export"]], ["CSV exports", "", [N, Y, Y, Y]], ["ATS integration", ATS_LIST.join(", ") + " and more.", [N, N, N, Y]], ["CRM integration", CRM_LIST.join(", ") + " and more.", [N, N, N, Y]],
  ["Smart outreach", "", []],
  ["Gmail integration", "", [Y, Y, Y, Y]], ["Outlook integration", "", [Y, Y, Y, Y]], ["Number of mailboxes", "", ["1", "1", "3 per seat", "6 per seat"]],
  ["Security & reporting", "", []],
  ["Security reporting", "Ask sales for our security documentation.", [N, N, N, Y]], ["SAML / SSO", "", [N, N, N, Y]],
  ["Billing", "", []], ["Credit / debit card", "", [Y, Y, Y, Y]], ["Invoice", "", [N, N, N, Y]],
  ["Support", "", []], ["Knowledge base", "", [Y, Y, Y, Y]], ["Chat and email support", "", [N, Y, Y, Y]], ["Priority support", "Guaranteed 24-hour response.", [N, N, N, Y]], ["Migration assistance", "", [N, N, N, Y]],
  ["Plan add-ons", "", []], ["TalentSeekr Agents", "Included with Business.", [N, N, N, Y]],
];
export default function Page() {
  return (
    <>
      <section className="relative overflow-hidden pt-20 pb-12 text-center"><div className="grid-bg absolute inset-0 -z-10" /><div className="glow absolute inset-0 -z-10" />
        <div className="container-x"><div className="eyebrow mb-4">pricing</div>
          <h1 className="h-display mx-auto max-w-[860px] text-[44px] md:text-[72px]">Flexible plans for every use case</h1>
          <p className="lead mx-auto mt-6 max-w-[600px]">Supercharge your organisation’s people intelligence with AI-powered recruitment. All prices in USD.</p></div></section>
      <section className="pb-20"><div className="container-x"><PricingCards />
        <div className="card mt-8 flex flex-col items-start justify-between gap-5 bg-navy p-8 text-white md:flex-row md:items-center"><div><div className="eyebrow !text-[#b9a3f2]">add-on</div><h3 className="mt-1 font-display text-2xl font-semibold">TalentSeekr Agents</h3><p className="mt-2 max-w-[520px] text-white/65">Always-on sourcing agents: unlimited email credits, auto-email or auto-shortlist modes, and access for any user in your organisation. Included with Business.</p></div><Link href="/demo" className="btn bg-white text-navy hover:bg-white/90">Talk to us</Link></div>
      </div></section>
      <TrustBar />
      <section className="section"><div className="container-x">
        <h2 className="h-section mb-10">Compare plans <span className="text-soft">& features</span></h2>
        <div className="overflow-x-auto rounded-xl2 border border-line bg-white"><table className="w-full min-w-[760px] text-left text-[14px]">
          <thead className="sticky top-0 bg-white"><tr className="border-b border-line"><th className="w-[34%] p-4" />{["Free", "Starter", "Growth", "Business"].map((p) => <th key={p} className="p-4 font-display text-[16px]">{p}</th>)}</tr></thead>
          <tbody>{rows.map(([l, d, v], i) => v.length === 0 ? (
            <tr key={i} className="bg-tint"><td colSpan={5} className="px-4 py-2.5 font-mono text-[11.5px] uppercase tracking-[0.12em] text-brand">{l}</td></tr>
          ) : (
            <tr key={i} className="border-t border-line/70"><td className="p-4"><div className="font-medium">{l}</div>{d && <div className="mt-0.5 text-[12.5px] text-muted">{d}</div>}</td>
              {v.map((c, j) => <td key={j} className="p-4">{c === true ? <Check size={17} className="text-brand" /> : c === false ? <Minus size={17} className="text-soft" /> : <span>{c}</span>}</td>)}</tr>
          ))}</tbody></table></div>
      </div></section>
      <FAQ /><CtaBand title="Start free, upgrade when you’re ready" />
    </>
  );
}
