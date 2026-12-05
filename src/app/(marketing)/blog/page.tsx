import type { Metadata } from "next";
import Link from "next/link";
import { BLOG } from "@/lib/content";
export const metadata: Metadata = { title: "Blog" };
export default function Page() {
  return (<><section className="pt-20 pb-10 text-center"><div className="container-x"><div className="eyebrow mb-4">blog</div><h1 className="h-display mx-auto max-w-[760px] text-[44px] md:text-[64px]">Ideas for modern recruiters</h1></div></section>
    <section className="section"><div className="container-x grid gap-5 md:grid-cols-2">{BLOG.map((b, i) => <Link key={b.slug} href={`/blog/${b.slug}`} className="card group overflow-hidden transition hover:-translate-y-1 hover:shadow-pop"><div className="h-44" style={{ background: `linear-gradient(135deg, hsl(${250 + i * 20} 60% 94%), hsl(${225 + i * 25} 70% 86%))` }} /><div className="p-7"><h2 className="font-display text-[22px] font-semibold tracking-tight">{b.t}</h2><p className="mt-3 text-[15px] text-muted">{b.d}</p></div></Link>)}</div></section></>);
}
