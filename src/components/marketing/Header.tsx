"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, X, Search, Send, Bot } from "lucide-react";
import Logo from "@/components/Logo";

const features = [
  { href: "/search", t: "Candidate search", d: "Plain-language AI search", Icon: Search },
  { href: "/outreach", t: "Outreach", d: "Multi-channel sequences", Icon: Send },
  { href: "/agents", t: "Agents", d: "Always-on sourcing", Icon: Bot },
];
const resources = [
  { href: "/blog", t: "Blog" }, { href: "/customers", t: "Customer stories" }, { href: "/referral", t: "Referral program" },
  { href: "/integrations/greenhouse", t: "Integrations" }, { href: "/demo", t: "Help center" },
];
const company = [
  { href: "/customers", t: "Customers" }, { href: "/partners", t: "Partners" }, { href: "/careers", t: "Careers" }, { href: "/terms/hire-for-good", t: "Hire for Good" },
];

function Dropdown({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="group relative">
      <button className="flex items-center gap-1 px-3 py-2 text-[15px] text-ink/80 hover:text-ink transition">
        {label}<ChevronDown size={14} className="transition group-hover:rotate-180" />
      </button>
      <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <div className="card min-w-[260px] p-2">{children}</div>
      </div>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/85 backdrop-blur-xl">
      <Link href="/signup" className="block bg-navy py-2 text-center text-[13px] text-white/90 hover:text-white">
        <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] font-semibold mr-2">NEW</span>Try our all-new TalentSeekr Agents →
      </Link>
      <div className="container-x flex h-[68px] items-center justify-between">
        <div className="flex items-center gap-8">
          <Logo />
          <nav className="hidden items-center md:flex">
            <Dropdown label="Features">
              {features.map(({ href, t, d, Icon }) => (
                <Link key={href} href={href} className="flex items-start gap-3 rounded-xl p-3 hover:bg-tint">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-100 text-brand"><Icon size={17} /></span>
                  <span><span className="block text-[14.5px] font-medium">{t}</span><span className="text-[13px] text-muted">{d}</span></span>
                </Link>
              ))}
            </Dropdown>
            <Link href="/agents" className="px-3 py-2 text-[15px] text-ink/80 hover:text-ink">Agents</Link>
            <Link href="/pricing" className="px-3 py-2 text-[15px] text-ink/80 hover:text-ink">Pricing</Link>
            <Dropdown label="Resources">
              {resources.map((r) => <Link key={r.t} href={r.href} className="block rounded-lg px-3 py-2 text-[14.5px] hover:bg-tint">{r.t}</Link>)}
            </Dropdown>
            <Dropdown label="Company">
              {company.map((r) => <Link key={r.t} href={r.href} className="block rounded-lg px-3 py-2 text-[14.5px] hover:bg-tint">{r.t}</Link>)}
            </Dropdown>
          </nav>
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <Link href="/login" className="px-3 py-2 text-[15px] text-ink/80 hover:text-ink">Sign in</Link>
          <Link href="/demo" className="btn-ghost btn-sm">Book a demo</Link>
          <Link href="/signup" className="btn-primary btn-sm">Try for free</Link>
        </div>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="md:hidden border-t border-line bg-paper px-5 pb-6 pt-3">
          {[...features, { href: "/pricing", t: "Pricing" }, { href: "/customers", t: "Customers" }, { href: "/blog", t: "Blog" }, { href: "/careers", t: "Careers" }, { href: "/partners", t: "Partners" }].map((i) => (
            <Link key={i.t} href={i.href} onClick={() => setOpen(false)} className="block border-b border-line/60 py-3 text-[16px]">{i.t}</Link>
          ))}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Link href="/login" className="btn-ghost">Sign in</Link>
            <Link href="/signup" className="btn-primary">Try for free</Link>
          </div>
        </div>
      )}
    </header>
  );
}
