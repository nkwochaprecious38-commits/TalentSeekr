import { PLANS, type PlanId } from "./content";
import type { SupabaseClient } from "@supabase/supabase-js";

export const planInfo = (id: string) => PLANS.find((p) => p.id === id) ?? PLANS[0];
export const isMissingTable = (e: any) => !!e && (e.code === "42P01" || e.code === "PGRST205" || /does not exist|schema cache|Could not find the table/i.test(e.message || ""));

export async function getPlanAndUsage(sb: SupabaseClient, userId: string) {
  const since = new Date(); since.setUTCDate(1); since.setUTCHours(0, 0, 0, 0);
  const prof = await sb.from("ts_profiles").select("plan").eq("id", userId).maybeSingle();
  if (prof.error) return { ready: false as const, plan: "free" as PlanId, used: {} as Record<string, number> };
  const plan = (prof.data?.plan ?? "free") as PlanId;
  const ev = await sb.from("ts_usage_events").select("kind, amount, created_at").eq("user_id", userId).gte("created_at", plan === "free" ? "1970-01-01" : since.toISOString());
  const used: Record<string, number> = {};
  const month: Record<string, number> = {};
  (ev.data ?? []).forEach((e: any) => { used[e.kind] = (used[e.kind] || 0) + e.amount; if (new Date(e.created_at) >= since) month[e.kind] = (month[e.kind] || 0) + e.amount; });
  return { ready: true as const, plan, used, month };
}
