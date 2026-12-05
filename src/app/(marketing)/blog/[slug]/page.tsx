import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG } from "@/lib/content";
import { CtaBand } from "@/components/marketing/Blocks";
export function generateStaticParams() { return BLOG.map((b) => ({ slug: b.slug })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const b = BLOG.find((x) => x.slug === slug); if (!b) notFound();
  return (<><article className="py-16"><div className="container-x max-w-[720px]"><Link href="/blog" className="text-[14px] text-muted hover:text-ink">← Blog</Link><h1 className="h-display mt-6 text-[36px] md:text-[52px]">{b.t}</h1><p className="lead mt-5">{b.d}</p>
    <div className="mt-10 space-y-5 text-[17px] leading-relaxed text-ink/85"><p>Great sourcing starts with a clear brief. Write the outcomes the hire must deliver, then the experience that makes those outcomes likely, and only then list the skills. TalentSeekr turns that language directly into filters and a ranked pool.</p><p>Review the first ten results critically. Mark who fits and who does not; each review teaches the ranking what you value, and the next batch improves.</p><p>Finally, keep the loop short: search, calibrate, shortlist, message. Teams that complete that loop inside a single afternoon consistently fill roles faster.</p></div></div></article><CtaBand title="Put these ideas to work" /></>);
}
