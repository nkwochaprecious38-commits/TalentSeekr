import type { Metadata } from "next";
import Link from "next/link";
import { Handshake, Building2, Code2 } from "lucide-react";
import { CtaBand } from "@/components/marketing/Blocks";
export const metadata: Metadata = { title: "Partners" };
const kinds = [[Building2, "Agency & consulting partners", "Resell TalentSeekr to your clients, get implementation support and a revenue share on every account."], [Code2, "Technology partners", "ATS, CRM, HRIS and data providers: build a native connection and reach recruiting teams where they work."], [Handshake, "Referral partners", "Know a team that is hiring? Introduce us and earn a reward when they subscribe."]] as const;
export default function Page() {
  return (<>
    <section className="pt-20 pb-10 text-center"><div className="container-x"><div className="eyebrow mb-4">partners</div><h1 className="h-display mx-auto max-w-[820px] text-[44px] md:text-[68px]">Grow with the TalentSeekr partner network</h1><p className="lead mx-auto mt-6 max-w-[580px]">We work with agencies, technology vendors and recruiting communities to make hiring faster for everyone.</p><Link href="/demo" className="btn-primary mt-8 h-12 px-7">Become a partner</Link></div></section>
    <section className="section"><div className="container-x grid gap-5 md:grid-cols-3">{kinds.map(([I, t, d]) => <div key={t} className="card p-8"><span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-brand-100 text-brand"><I size={22} /></span><h3 className="h-card !text-[22px]">{t}</h3><p className="mt-3 text-[15px] leading-relaxed text-muted">{d}</p></div>)}</div></section>
    <CtaBand title="Let’s build something together" />
  </>);
}
