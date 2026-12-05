import type { Metadata } from "next";
import { getCtx } from "@/lib/ctx";
import Sidebar from "@/components/app/Sidebar";
export const metadata: Metadata = { title: { default: "Workspace", template: "%s | TalentSeekr" }, robots: { index: false } };
export const dynamic = "force-dynamic";
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const c = await getCtx();
  let unread = 0; if (c.ready) { const { count } = await c.sb.from("ts_notifications").select("id", { count: "exact", head: true }).eq("read", false); unread = count ?? 0; }
  return (
    <div className="min-h-screen bg-paper lg:flex"><Sidebar email={c.user.email || ""} plan={c.plan} isAdmin={c.isAdmin} unread={unread} />
      <main className="min-w-0 flex-1 px-5 py-8 md:px-10 md:py-10"><div className="mx-auto max-w-[1100px]">{children}</div></main></div>
  );
}
