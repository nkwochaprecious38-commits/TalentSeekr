import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { adminClient } from "@/lib/supabase/admin";
import { activatePlan } from "@/lib/billing";

export async function POST(req: Request) {
  const sb = await createClient(); const { data: { user } } = await sb.auth.getUser();
  const admins = (process.env.ADMIN_EMAILS || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  if (!user || !admins.includes((user.email || "").toLowerCase())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const p = z.object({ email: z.string().email(), plan: z.enum(["starter", "growth", "business"]), ref: z.string().max(100).optional() }).safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Provide a valid email and plan." }, { status: 400 });
  const admin = adminClient(); if (!admin) return NextResponse.json({ error: "SUPABASE_SERVICE_ROLE_KEY is not configured on the server." }, { status: 503 });
  const r = await activatePlan(admin, p.data.email.toLowerCase(), p.data.plan, p.data.ref ?? `admin:${user.email}`);
  if (!r.ok) return NextResponse.json({ error: r.reason === "no_account" ? "No TalentSeekr account uses that email." : r.reason }, { status: 400 });
  return NextResponse.json({ ok: true });
}
