export default function Legal({ title, updated = "1 December 2026", sections }: { title: string; updated?: string; sections: [string, string][] }) {
  return (<section className="py-20"><div className="container-x max-w-[760px]"><h1 className="h-display text-[38px] md:text-[54px]">{title}</h1><p className="mt-3 text-[14px] text-muted">Last updated {updated}</p>
    <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-[13.5px] text-amber-900">This is a working template written for the product build. Have it reviewed by qualified counsel before launch.</p>
    <div className="mt-10 space-y-8">{sections.map(([h, t], i) => <div key={h}><h2 className="mb-2 font-display text-[22px] font-semibold tracking-tight">{i + 1}. {h}</h2><p className="text-[16px] leading-relaxed text-ink/80">{t}</p></div>)}</div></div></section>);
}
