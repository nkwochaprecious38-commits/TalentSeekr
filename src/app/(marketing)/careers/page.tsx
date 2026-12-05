import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Heart, Rocket, Globe2 } from "lucide-react";
import { CAREERS } from "@/lib/content";
import { CtaBand } from "@/components/marketing/Blocks";
export const metadata: Metadata = { title: "Careers" };
export default function Page() {
  return (<>
    <section className="pt-20 pb-10 text-center"><div className="container-x"><div className="eyebrow mb-4">careers</div><h1 className="h-display mx-auto max-w-[820px] text-[44px] md:text-[68px]">Help the world discover top talent</h1><p className="lead mx-auto mt-6 max-w-[580px]">We’re a small, remote-first team building the recruiting tools we always wanted.</p></div></section>
    <section className="py-12"><div className="container-x grid gap-5 md:grid-cols-3">{[[Rocket, "Ship fast", "Small teams, real ownership, weekly releases."], [Globe2, "Work from anywhere", "Remote-first with a few shared hours for collaboration."], [Heart, "Care about craft", "We sweat the details because recruiters feel them every day."]].map(([I, t, d]: any) => <div key={t} className="card p-7"><I className="mb-4 text-brand" /><h3 className="h-card !text-[21px]">{t}</h3><p className="mt-2 text-[15px] text-muted">{d}</p></div>)}</div></section>
    <section className="section"><div className="container-x max-w-[900px]"><h2 className="h-section mb-8">Open roles</h2>
      <div className="divide-y divide-line rounded-xl2 border border-line bg-white">{CAREERS.map((r) => <Link key={r.t} href="/demo?topic=careers" className="group flex items-center justify-between gap-4 p-6 transition hover:bg-tint"><div><div className="font-display text-[18px] font-medium">{r.t}</div><div className="mt-1 text-[14px] text-muted">{r.team} · {r.loc}</div></div><ArrowUpRight className="text-soft transition group-hover:text-brand" /></Link>)}</div></div></section>
    <CtaBand title="Don’t see your role?" sub="Tell us how you’d help and we’ll be in touch." />
  </>);
}
