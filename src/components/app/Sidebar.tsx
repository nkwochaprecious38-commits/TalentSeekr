"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, Search, FolderKanban, Send, Bot, BarChart3, CreditCard, Settings, Shield, LogOut, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";

const items = [["/app", "Dashboard", LayoutDashboard], ["/app/search", "Search", Search], ["/app/projects", "Projects", FolderKanban], ["/app/outreach", "Outreach", Send], ["/app/agents", "Agents", Bot], ["/app/insights", "Insights", BarChart3], ["/app/billing", "Billing", CreditCard], ["/app/settings", "Settings", Settings]] as const;

export default function Sidebar({ email, plan, isAdmin, unread }: { email: string; plan: string; isAdmin: boolean; unread: number }) {
  const path = usePathname(); const [open, setOpen] = useState(false);
  const nav = (
    <nav className="flex flex-1 flex-col gap-1 py-4">
      {items.map(([href, label, Icon]) => { const on = href === "/app" ? path === href : path.startsWith(href); return (
        <Link key={href} href={href} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14.5px] transition ${on ? "bg-brand-100 font-medium text-brand-700" : "text-muted hover:bg-tint hover:text-ink"}`}><Icon size={18} />{label}</Link>); })}
      {isAdmin && <Link href="/app/admin" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14.5px] text-muted hover:bg-tint"><Shield size={18} />Admin</Link>}
    </nav>
  );
  const foot = (
    <div className="border-t border-line pt-4">
      <div className="mb-3 flex items-center gap-2 px-1"><span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-brand-700">{plan}</span>{unread > 0 && <span className="rounded-full bg-rose-500 px-2 py-0.5 text-[11px] font-semibold text-white">{unread} new</span>}</div>
      <div className="truncate px-1 text-[12.5px] text-muted">{email}</div>
      <form action="/auth/signout" method="post"><button className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[14.5px] text-muted hover:bg-tint hover:text-ink"><LogOut size={18} />Sign out</button></form>
    </div>
  );
  return (<>
    <aside className="sticky top-0 hidden h-screen w-[250px] shrink-0 flex-col border-r border-line bg-white px-4 py-5 lg:flex"><Logo href="/app" />{nav}{foot}</aside>
    <div className="sticky top-0 z-40 flex items-center justify-between border-b border-line bg-white px-4 py-3 lg:hidden"><Logo href="/app" /><button onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button></div>
    {open && <div className="fixed inset-x-0 top-[57px] z-30 flex max-h-[calc(100vh-57px)] flex-col overflow-auto border-b border-line bg-white px-4 pb-4 lg:hidden">{nav}{foot}</div>}
  </>);
}
