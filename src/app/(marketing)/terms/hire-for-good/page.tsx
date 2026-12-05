import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Hire for Good" };
export default function Page() {
  return (<section className="py-20"><div className="container-x max-w-[760px]"><div className="eyebrow mb-4">Hire for Good</div><h1 className="h-display text-[40px] md:text-[56px]">Free access for hiring that helps people</h1><p className="lead mt-6">Non-profits, social enterprises and community programmes can apply for discounted or free TalentSeekr access. We ask for a short description of your mission and the roles you’re hiring for; approved teams receive a Growth-level workspace for twelve months.</p><Link href="/demo?topic=hire-for-good" className="btn-primary mt-8">Apply for access</Link></div></section>);
}
