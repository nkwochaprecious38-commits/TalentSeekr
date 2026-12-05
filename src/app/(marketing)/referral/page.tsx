import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/marketing/Blocks";
export const metadata: Metadata = { title: "Referral program" };
export default function Page() {
  return (<><section className="pt-20 pb-10 text-center"><div className="container-x"><div className="eyebrow mb-4">referral</div><h1 className="h-display mx-auto max-w-[780px] text-[44px] md:text-[64px]">Share TalentSeekr, earn credits</h1><p className="lead mx-auto mt-6 max-w-[560px]">Invite a fellow recruiter. When they subscribe, you both receive bonus contact credits.</p><Link href="/signup" className="btn-primary mt-8 h-12 px-7">Get your referral link</Link></div></section>
    <section className="section"><div className="container-x grid gap-5 md:grid-cols-3">{[["1", "Share your link", "Every account has a personal referral code in Settings."], ["2", "They sign up", "Your friend creates a free account with your code."], ["3", "You both win", "Credits land once their first paid plan is confirmed."]].map(([n, t, d]) => <div key={n} className="card p-8"><div className="mb-4 font-mono text-brand">0{n}</div><h3 className="h-card !text-[22px]">{t}</h3><p className="mt-2 text-muted">{d}</p></div>)}</div></section><CtaBand title="Start referring today" /></>);
}
