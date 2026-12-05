import type { SupabaseClient } from "@supabase/supabase-js";
import type { PlanId } from "./content";

/** Map a Selar payload to one of our plans using the plan slug / amount. Payload shape differs per Selar product, so we check several fields. */
export function detectPlan(payload: any): Exclude<PlanId, "free"> | null {
  const hay = JSON.stringify(payload ?? {}).toLowerCase();
  if (/47plan/.test(hay)) return "starter"; if (/57plan/.test(hay)) return "growth"; if (/97plan/.test(hay)) return "business";
  const amt = Number(payload?.amount ?? payload?.price ?? payload?.total ?? payload?.data?.amount ?? NaN);
  if (amt === 47) return "starter"; if (amt === 57) return "growth"; if (amt === 97) return "business";
  const n = String(payload?.plan ?? payload?.product_name ?? payload?.product?.name ?? "").toLowerCase();
  if (n.includes("starter")) return "starter"; if (n.includes("growth")) return "growth"; if (n.includes("business")) return "business";
  return null;
}
export function detectEmail(p: any): string | null {
  const e = p?.email ?? p?.customer_email ?? p?.customer?.email ?? p?.buyer?.email ?? p?.data?.email ?? p?.data?.customer?.email;
  return typeof e === "string" && e.includes("@") ? e.trim().toLowerCase() : null;
}
export function isPaid(p: any): boolean {
  const s = String(p?.status ?? p?.payment_status ?? p?.data?.status ?? "success").toLowerCase();
  return ["success", "successful", "paid", "completed", "complete", "approved"].includes(s);
}
export async function activatePlan(admin: SupabaseClient, email: string, plan: Exclude<PlanId, "free">, ref?: string) {
  const { data: prof } = await admin.from("ts_profiles").select("id").ilike("email", email).maybeSingle();
  if (!prof) return { ok: false as const, reason: "no_account" };
  const end = new Date(); end.setUTCDate(end.getUTCDate() + 31);
  await admin.from("ts_subscriptions").update({ status: "canceled" }).eq("user_id", prof.id).eq("status", "active");
  const ins = await admin.from("ts_subscriptions").insert({ user_id: prof.id, plan, status: "active", provider: "selar", provider_ref: ref ?? null, current_period_end: end.toISOString() });
  if (ins.error) return { ok: false as const, reason: ins.error.message };
  await admin.from("ts_profiles").update({ plan }).eq("id", prof.id);
  await admin.from("ts_notifications").insert({ user_id: prof.id, title: `Your ${plan[0].toUpperCase() + plan.slice(1)} plan is active`, body: "Thanks for subscribing — your new limits are live." });
  return { ok: true as const, userId: prof.id };
}
