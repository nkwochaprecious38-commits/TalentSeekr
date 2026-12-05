import Link from "next/link";
import Logo from "@/components/Logo";

const cols = [
  { h: "Product", l: [["Candidate search", "/search"], ["Outreach", "/outreach"], ["TalentSeekr Agents", "/agents"], ["Pricing", "/pricing"], ["Integrations", "/integrations/greenhouse"]] },
  { h: "Resources", l: [["Blog", "/blog"], ["Referral", "/referral"], ["Help center", "/demo"], ["Customer stories", "/customers"], ["Book a demo", "/demo"]] },
  { h: "Company", l: [["Partners", "/partners"], ["Customers", "/customers"], ["Hire for Good", "/terms/hire-for-good"], ["Careers", "/careers"]] },
  { h: "Security", l: [["Privacy choices", "/privacy-center"], ["Responsible disclosure", "/responsible-disclosure"], ["Privacy policy", "/privacy-policy"], ["Terms of service", "/services-agreement"], ["Cookie policy", "/cookie-policy"]] },
];
export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-x py-20">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 rounded-xl3 border border-white/10 bg-gradient-to-br from-navy-700 to-navy-800 p-8 md:flex-row md:items-center md:p-12">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">The future of recruiting<br />starts with TalentSeekr</h2>
            <p className="mt-3 text-white/60">Try TalentSeekr for free and explore AI-powered search today.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/signup" className="btn bg-white text-navy hover:bg-white/90">Free trial</Link>
            <Link href="/login" className="btn border border-white/25 text-white hover:bg-white/10">Sign in</Link>
          </div>
        </div>
        <div className="grid gap-10 md:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-[240px] text-[14px] leading-relaxed text-white/55">Discover top talent. AI people search for modern recruiting teams.</p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-[12px] text-white/70">
              <span className="h-2 w-2 rounded-full bg-emerald-400" /> All systems operational
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <h4 className="mb-4 font-mono text-[12px] uppercase tracking-[0.12em] text-white/45">{c.h}</h4>
              <ul className="space-y-2.5">{c.l.map(([t, h]) => <li key={t}><Link href={h} className="text-[14.5px] text-white/80 hover:text-white">{t}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-[13px] text-white/50 md:flex-row">
          <span>© {new Date().getFullYear()} TalentSeekr. All rights reserved.</span>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy-policy">Privacy policy</Link><Link href="/services-agreement">Terms of service</Link>
            <Link href="/cookie-policy">Cookie policy</Link><Link href="/privacy-center">Do not sell or share my personal information</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
