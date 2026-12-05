import Link from "next/link";
import Logo from "@/components/Logo";
import { Sparkles } from "lucide-react";
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.05fr]">
      <div className="flex flex-col px-6 py-8 md:px-14">
        <Logo />
        <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-10">{children}</div>
        <p className="text-[12.5px] text-muted">© {new Date().getFullYear()} TalentSeekr · <Link href="/privacy-policy" className="hover:text-ink">Privacy</Link> · <Link href="/services-agreement" className="hover:text-ink">Terms</Link></p>
      </div>
      <div className="relative hidden overflow-hidden bg-navy p-14 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand/30 blur-3xl" /><div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo-original.jpg" alt="TalentSeekr — Discover Top Talent" className="relative mx-auto w-[300px] rounded-3xl shadow-2xl" />
        <div className="relative"><Sparkles className="mb-4 text-[#ebd393]" /><p className="max-w-[460px] font-display text-[28px] font-medium leading-snug tracking-tight">“One prompt, a ranked pool, and the reasoning behind every match.”</p><p className="mt-3 text-white/55">Describe who you need. TalentSeekr does the sourcing.</p></div>
      </div>
    </div>
  );
}
