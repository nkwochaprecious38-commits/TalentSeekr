import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getPlanAndUsage, planInfo } from "@/lib/plan";

export async function getCtx() {
  const sb = await createClient(); const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  const u = await getPlanAndUsage(sb, user.id);
  const admins = (process.env.ADMIN_EMAILS || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  return { sb, user, ready: u.ready, plan: u.plan, info: planInfo(u.plan), used: u.used, month: ((u as any).month ?? {}) as Record<string, number>, isAdmin: admins.includes((user.email || "").toLowerCase()) };
}
