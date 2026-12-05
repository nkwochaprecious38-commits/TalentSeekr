import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
const S = z.object({ name: z.string().trim().min(1).max(120), email: z.string().email(), company: z.string().max(160).optional(), size: z.string().max(20).optional(), message: z.string().trim().min(3).max(3000) });
export async function POST(req: Request) {
  const p = S.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Please complete name, a valid email and a message." }, { status: 400 });
  const sb = await createClient();
  const { error } = await sb.from("ts_contact_requests").insert(p.data);
  if (error) return NextResponse.json({ error: /does not exist|schema cache/i.test(error.message) ? "Contact storage isn't set up yet — run supabase/migrations/001_ts_schema.sql." : "Could not send your message. Please try again." }, { status: 503 });
  return NextResponse.json({ ok: true });
}
