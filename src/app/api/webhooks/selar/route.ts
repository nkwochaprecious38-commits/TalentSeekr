import { NextResponse } from "next/server";
import { adminClient } from "@/lib/supabase/admin";
import { activatePlan, detectEmail, detectPlan, isPaid } from "@/lib/billing";
import { timingSafeEqual } from "crypto";

const safeEq = (a: string, b: string) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); };

/**
 * Selar → TalentSeekr payment confirmation.
 * Configure the webhook in Selar to POST here with ?token=<SELAR_WEBHOOK_SECRET> (or an x-webhook-token header).
 * A browser redirect after checkout NEVER activates a plan; only this authenticated call (or an admin) does.
 */
export async function POST(req: Request) {
  const secret = process.env.SELAR_WEBHOOK_SECRET; const admin = adminClient();
  if (!secret || !admin) return NextResponse.json({ error: "Webhook not configured (SELAR_WEBHOOK_SECRET / SUPABASE_SERVICE_ROLE_KEY)." }, { status: 503 });
  const token = new URL(req.url).searchParams.get("token") ?? req.headers.get("x-webhook-token") ?? "";
  if (!safeEq(token, secret)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const payload = await req.json().catch(async () => Object.fromEntries(new URLSearchParams(await req.text())));
  const email = detectEmail(payload), plan = detectPlan(payload), paid = isPaid(payload);
  const log = async (processed: boolean, note: string) => { await admin.from("ts_payment_events").insert({ provider: "selar", email, plan, payload, processed, note }); };
  if (!paid) { await log(false, "status not paid"); return NextResponse.json({ ok: true, ignored: "not paid" }); }
  if (!email || !plan) { await log(false, "could not identify email/plan — activate manually in /app/admin"); return NextResponse.json({ ok: true, queued: "manual review" }); }
  const r = await activatePlan(admin, email, plan, String(payload?.reference ?? payload?.order_id ?? payload?.id ?? ""));
  await log(r.ok, r.ok ? "activated" : `failed: ${r.reason}`);
  return NextResponse.json({ ok: r.ok, ...(r.ok ? {} : { reason: r.reason }) }, { status: r.ok ? 200 : 202 });
}
