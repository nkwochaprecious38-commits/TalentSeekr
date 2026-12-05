"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, Minus, Plus, ShieldCheck, KeyRound, Plug, Quote } from "lucide-react";
import { CUSTOMERS, FAQS, INTEGRATIONS, PLANS, TRUST, QUOTES, ENTERPRISE } from "@/lib/content";

export const Eyebrow = ({ n, children }: { n?: string; children: React.ReactNode }) => (
  <div className="eyebrow mb-4">{n && <span className="mr-2 text-soft">[{n}]</span>}{children}</div>
);

export function TrustBar() {
  const items = [...TRUST, ...TRUST];
  return (
    <section className="border-y border-line bg-white/60 py-8">
      <p className="mb-6 text-center text-[14px] text-muted">Trusted by 25,000 teams, recruiters, and hiring managers</p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-14">
          {items.map((t, i) => <span key={i} className="font-display text-[22px] font-semibold tracking-tight text-soft">{t}</span>)}
        </div>
      </div>
    </section>
  );
}

export function StatsRow({ stats }: { stats: { v: string; l: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl2 border border-line bg-line md:grid-cols-4">
      {stats.map((s) => <div key={s.l} className="bg-white p-7"><div className="h-display text-5xl text-brand">{s.v}</div><div className="mt-2 text-[14px] text-muted">{s.l}</div></div>)}
    </div>
  );
}

export function CoreFeatures({ n, title, items }: { n: string; title: string; items: string[][] }) {
  return (
    <section className="section">
      <div className="container-x">
        <Eyebrow n={n}>core features</Eyebrow>
        <h2 className="h-section max-w-[720px]">{title}</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map(([t, d], i) => (
            <div key={t} className="card group p-7 transition hover:-translate-y-1 hover:shadow-pop">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-brand-100 font-mono text-[13px] text-brand">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="h-card !text-[21px]">{t}</h3><p className="mt-3 text-[15px] leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeatureRow({ eyebrow, title, body, cta, href = "/signup", visual, flip, tint }: { eyebrow: string; title: string; body: string; cta?: string; href?: string; visual: React.ReactNode; flip?: boolean; tint?: boolean }) {
  return (
    <div className={`grid items-center gap-10 py-10 md:grid-cols-2 md:gap-16 md:py-14 ${tint ? "" : ""}`}>
      <div className={flip ? "md:order-2" : ""}>
        <div className="eyebrow mb-3">{eyebrow}</div>
        <h3 className="h-section !text-[30px] md:!text-[40px]">{title}</h3>
        <p className="lead mt-4 max-w-[500px]">{body}</p>
        {cta && <Link href={href} className="btn-dark mt-7">{cta}<ArrowRight size={16} /></Link>}
      </div>
      <div className={`${flip ? "md:order-1" : ""} relative`}><div className="absolute -inset-6 -z-10 rounded-[40px] bg-gradient-to-br from-brand-100/70 to-transparent blur-2xl" />{visual}</div>
    </div>
  );
}

export function CustomerCards({ title = "How top teams win with TalentSeekr", n }: { title?: string; n?: string }) {
  return (
    <section className="section">
      <div className="container-x">
        <Eyebrow n={n}>customer stories</Eyebrow>
        <div className="flex items-end justify-between gap-4"><h2 className="h-section max-w-[640px]">{title}</h2><Link href="/customers" className="hidden items-center gap-1 text-[14px] font-medium text-brand md:flex">All stories <ArrowRight size={15} /></Link></div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CUSTOMERS.map((c, i) => (
            <Link key={c.slug} href={`/customers/${c.slug}`} className="card group overflow-hidden transition hover:-translate-y-1 hover:shadow-pop">
              <div className="grid h-40 place-items-center" style={{ background: `linear-gradient(135deg, hsl(${255 + i * 18} 60% 94%), hsl(${230 + i * 20} 70% 88%))` }}>
                <span className="font-display text-[26px] font-bold tracking-tight text-navy/80">{c.name}</span>
              </div>
              <div className="p-5"><h3 className="font-display text-[17px] font-semibold leading-snug tracking-tight">{c.title}</h3><p className="mt-3 text-[13px] text-muted">{c.person}, {c.role}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium text-brand">Read story <ArrowRight size={14} className="transition group-hover:translate-x-1" /></span></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function QuoteBlock({ i = 0, dark }: { i?: number; dark?: boolean }) {
  const q = QUOTES[i % QUOTES.length];
  return (
    <section className="py-6 md:py-10"><div className="container-x">
      <figure className={`rounded-xl3 p-8 md:p-14 ${dark ? "bg-navy text-white" : "bg-brand-50"}`}>
        <Quote className="mb-5 text-brand" size={30} />
        <blockquote className="max-w-[860px] font-display text-[24px] font-medium leading-snug tracking-tight md:text-[34px]">“{q.q}”</blockquote>
        <figcaption className={`mt-7 text-[15px] ${dark ? "text-white/70" : "text-muted"}`}><b className={dark ? "text-white" : "text-ink"}>{q.n}</b> — {q.r}</figcaption>
      </figure></div></section>
  );
}

export function Enterprise({ n }: { n?: string }) {
  const icons = [ShieldCheck, KeyRound, Plug];
  return (
    <section className="section bg-navy text-white"><div className="container-x">
      <div className="eyebrow mb-4 !text-[#b9a3f2]">{n && <span className="mr-2 opacity-60">[{n}]</span>}Enterprise ready</div>
      <h2 className="h-section max-w-[640px] !text-white">Built for enterprise scale</h2>
      <p className="mt-4 max-w-[620px] text-[17px] leading-relaxed text-white/60">Roll AI agents out across your recruiting organisation with the security, governance and integrations your stack already expects.</p>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {ENTERPRISE.map(([t, d], i) => { const I = icons[i]; return (
          <div key={t} className="rounded-xl2 border border-white/10 bg-white/[0.04] p-7"><I className="mb-5 text-[#b9a3f2]" size={26} /><h3 className="font-display text-[20px] font-semibold">{t}</h3><p className="mt-3 text-[15px] leading-relaxed text-white/60">{d}</p></div>
        ); })}
      </div></div></section>
  );
}

export function FAQ({ n }: { n?: string }) {
  const [o, setO] = useState<number | null>(0);
  return (
    <section className="section"><div className="container-x grid gap-12 md:grid-cols-[1fr_1.4fr]">
      <div><Eyebrow n={n}>FAQ</Eyebrow><h2 className="h-section">Your questions, answered</h2>
        <p className="lead mt-4">Need a hand fitting TalentSeekr into your recruiting workflow? Our team is a message away.</p>
        <Link href="/demo" className="btn-ghost mt-6">Talk to sales</Link></div>
      <div className="divide-y divide-line rounded-xl2 border border-line bg-white">
        {FAQS.map((f, i) => (
          <div key={f.q}><button onClick={() => setO(o === i ? null : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-[17px] font-medium" aria-expanded={o === i}>{f.q}{o === i ? <Minus size={18} className="shrink-0 text-brand" /> : <Plus size={18} className="shrink-0 text-muted" />}</button>
            <div className={`grid transition-all duration-300 ${o === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}><div className="overflow-hidden"><p className="px-6 pb-6 text-[15px] leading-relaxed text-muted">{f.a}</p></div></div></div>
        ))}
      </div></div></section>
  );
}

export function IntegrationsGrid({ n }: { n?: string }) {
  return (
    <section className="section bg-white border-y border-line"><div className="container-x">
      <Eyebrow n={n}>ATS & CRM integrations</Eyebrow>
      <h2 className="h-section max-w-[560px]">Integrates with tools you use</h2>
      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
        {INTEGRATIONS.map((i) => (
          <Link key={i.slug} href={`/integrations/${i.slug}`} className="card flex h-28 flex-col items-center justify-center gap-1 transition hover:-translate-y-1 hover:shadow-pop">
            <span className="font-display text-[22px] font-semibold tracking-tight text-navy/80">{i.name}</span><span className="font-mono text-[11px] uppercase tracking-wider text-soft">{i.kind}</span>
          </Link>
        ))}
      </div>
      <p className="mt-8 text-center text-[15px] text-muted">and 40+ more — or export a clean CSV any time.</p>
    </div></section>
  );
}

export function PricingCards({ compact }: { compact?: boolean }) {
  const [yearly, setYearly] = useState(false);
  const shown = (p: number) => (yearly ? Math.round(p * 0.85) : p);
  return (
    <div>
      <div className="mb-10 flex items-center justify-center gap-3">
        <div className="inline-flex rounded-full border border-line bg-white p-1 text-[14px]">
          {["Monthly", "Yearly"].map((l) => <button key={l} onClick={() => setYearly(l === "Yearly")} className={`rounded-full px-5 py-1.5 transition ${(l === "Yearly") === yearly ? "bg-ink text-white" : "text-muted"}`}>{l}</button>)}
        </div>
        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[12px] font-medium text-emerald-700">15% off</span>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((p) => (
          <div key={p.id} className={`card relative flex flex-col p-7 ${p.popular ? "border-brand ring-4 ring-brand/10" : ""}`}>
            {p.popular && <span className="absolute -top-3 left-7 rounded-full bg-brand px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">Popular</span>}
            <h3 className="font-display text-[22px] font-semibold">{p.name}</h3>
            <div className="mt-4 flex items-end gap-1"><span className="font-display text-[44px] font-semibold leading-none tracking-tight">${shown(p.price)}</span><span className="pb-1 text-[13px] text-muted">/ {p.id === "free" ? "seat / month" : "month"}</span></div>
            {yearly && p.price > 0 && <div className="mt-1 text-[12px] text-muted">billed yearly · save 15%</div>}
            <p className="mt-4 min-h-[66px] text-[14.5px] leading-relaxed text-muted">{p.blurb}</p>
            {p.href.startsWith("http") ? <a href={p.href} target="_blank" rel="noopener noreferrer" className={`${p.popular ? "btn-primary" : "btn-ghost"} mt-5`}>{p.cta}</a> : <Link href={p.href} className="btn-ghost mt-5">{p.cta}</Link>}
            {!compact && <div className="mt-6 border-t border-line pt-5">
              {p.lead && <div className="mb-3 text-[13px] font-medium">{p.lead}</div>}
              <ul className="space-y-2.5">{p.features.map((f) => <li key={f} className="flex gap-2.5 text-[14px]"><Check size={16} className="mt-0.5 shrink-0 text-brand" />{f}</li>)}</ul></div>}
          </div>
        ))}
      </div>
    </div>
  );
}

export function CtaBand({ title, sub }: { title: string; sub?: string }) {
  return (
    <section className="py-10"><div className="container-x"><div className="relative overflow-hidden rounded-xl3 bg-gradient-to-br from-brand to-[#5a38b0] p-10 text-white md:p-16">
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
      <h2 className="h-display relative max-w-[640px] !text-white text-[34px] md:text-[48px]">{title}</h2>
      {sub && <p className="relative mt-4 max-w-[520px] text-[17px] text-white/75">{sub}</p>}
      <div className="relative mt-8 flex flex-wrap gap-3"><Link href="/signup" className="btn bg-white text-navy hover:bg-white/90">Try for free</Link><Link href="/demo" className="btn border border-white/30 text-white hover:bg-white/10">Book a demo</Link></div>
    </div></div></section>
  );
}
