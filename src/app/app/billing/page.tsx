import type { Metadata } from "next";
import { Check } from "lucide-react";
import { getCtx } from "@/lib/ctx";
import { PLANS } from "@/lib/content";
import { PageHead, Meter, SetupBanner } from "@/components/app/Bits";
export const metadata: Metadata = { title: "Billing" };
export default async function Page() {
  const c = await getCtx();
  const { data: sub } = c.ready ? await c.sb.from("ts_subscriptions").select("plan, status, current_period_end, created_at").eq("status", "active").order("created_at", { ascending: false }).limit(1).maybeSingle() : { data: null };
  return (<>{!c.ready && <SetupBanner />}<PageHead title="Billing" sub="Your plan, usage and upgrade options." />
    <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
      <div className="card space-y-5 self-start p-6"><div className="flex items-center justify-between"><h2 className="font-display text-[18px] font-semibold">Current plan</h2><span className="rounded-full bg-brand-100 px-3 py-1 text-[12px] font-semibold uppercase text-brand-700">{c.info.name}</span></div>
        {sub?.current_period_end && <p className="text-[14px] text-muted">Active until {new Date(sub.current_period_end).toLocaleDateString()}</p>}
        <Meter label="Searches (this month)" used={c.month.search ?? 0} limit={c.info.searches} /><Meter label="Contact credits" used={c.used.contact_credit ?? 0} limit={c.info.contactCredits} /><Meter label="Export credits (this month)" used={c.month.export ?? 0} limit={c.info.exportCredits} />
        <p className="rounded-xl bg-tint p-4 text-[13px] leading-relaxed text-muted">After checkout, your plan activates once Selar confirms the payment to us — a redirect alone doesn’t unlock anything. Use the <b className="text-ink">same email</b> ({c.user.email}) at checkout. Not active after a few minutes? Contact us with your receipt and we’ll activate it manually.</p></div>
      <div className="grid gap-4 sm:grid-cols-2">{PLANS.filter((p) => p.id !== "free").map((p) => { const cur = p.id === c.plan; return (
        <div key={p.id} className={`card flex flex-col p-5 ${p.popular ? "border-brand ring-4 ring-brand/10" : ""}`}><div className="flex items-baseline justify-between"><h3 className="font-display text-[19px] font-semibold">{p.name}</h3><div><span className="font-display text-2xl font-semibold">${p.price}</span><span className="text-[12px] text-muted">/mo</span></div></div>
          <ul className="my-4 flex-1 space-y-2">{p.features.slice(0, 5).map((f) => <li key={f} className="flex gap-2 text-[13px]"><Check size={14} className="mt-0.5 shrink-0 text-brand" />{f}</li>)}</ul>
          {cur ? <div className="btn-ghost pointer-events-none">Current plan</div> : <a href={p.href} target="_blank" rel="noopener noreferrer" className={p.popular ? "btn-primary" : "btn-ghost"}>Upgrade to {p.name}</a>}</div>); })}</div></div></>);
}
