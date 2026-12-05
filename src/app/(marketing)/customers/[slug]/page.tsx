import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { CUSTOMERS } from "@/lib/content";
import { CtaBand, CustomerCards } from "@/components/marketing/Blocks";
export function generateStaticParams() { return CUSTOMERS.map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const c = CUSTOMERS.find((x) => x.slug === slug); return { title: c?.title ?? "Customer story" }; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const c = CUSTOMERS.find((x) => x.slug === slug); if (!c) notFound();
  return (<>
    <section className="pt-14 pb-10"><div className="container-x max-w-[900px]">
      <Link href="/customers" className="mb-8 inline-flex items-center gap-1 text-[14px] text-muted hover:text-ink"><ArrowLeft size={15} />All stories</Link>
      <div className="eyebrow mb-3">{c.name}</div><h1 className="h-display text-[38px] md:text-[56px]">{c.title}</h1><p className="lead mt-5">{c.summary}</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">{c.stats.map(([v, l]) => <div key={l} className="card p-6"><div className="h-display text-4xl text-brand">{v}</div><div className="mt-1 text-[14px] text-muted">{l}</div></div>)}</div>
    </div></section>
    <section className="pb-14"><div className="container-x max-w-[760px] space-y-10 text-[17px] leading-relaxed text-ink/85">
      {[["The challenge", c.challenge], ["The solution", c.solution], ["The result", c.result]].map(([h, t]) => <div key={h}><h2 className="mb-3 font-display text-[26px] font-semibold tracking-tight">{h}</h2><p>{t}</p></div>)}
      <figure className="rounded-xl3 bg-brand-50 p-8"><blockquote className="font-display text-[24px] leading-snug tracking-tight">“{c.quote}”</blockquote><figcaption className="mt-4 text-[15px] text-muted"><b className="text-ink">{c.person}</b>, {c.role} at {c.name}</figcaption></figure>
    </div></section>
    <CustomerCards title="More stories" /><CtaBand title="Ready to see your own numbers move?" />
  </>);
}
