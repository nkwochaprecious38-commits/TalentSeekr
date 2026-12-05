import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { getPlanAndUsage, planInfo } from "@/lib/plan";

const csv = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
export async function POST(req: Request) {
  const sb = await createClient(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const p = z.object({ projectId: z.string().uuid() }).safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Invalid project." }, { status: 400 });
  const u = await getPlanAndUsage(sb, user.id); const info = planInfo(u.plan);
  if (info.exportCredits === 0) return NextResponse.json({ error: "CSV export is available on paid plans.", code: "limit" }, { status: 402 });
  const { data, error } = await sb.from("ts_project_candidates").select("status, score, notes, candidates:ts_candidates(full_name, title, company, location, seniority, years_experience, skills, linkedin_url)").eq("project_id", p.data.projectId);
  if (error) return NextResponse.json({ error: "Could not load project." }, { status: 500 });
  const used = (u as any).month?.export ?? 0;
  if (used + (data?.length ?? 0) > info.exportCredits) return NextResponse.json({ error: `Export would exceed your ${info.exportCredits} monthly export credits.`, code: "limit" }, { status: 402 });
  const head = ["Name", "Title", "Company", "Location", "Seniority", "Years", "Skills", "Profile", "Status", "Score", "Notes"];
  const rows = (data ?? []).map((r: any) => [r.candidates?.full_name, r.candidates?.title, r.candidates?.company, r.candidates?.location, r.candidates?.seniority, r.candidates?.years_experience, (r.candidates?.skills || []).join("; "), r.candidates?.linkedin_url, r.status, r.score, r.notes].map(csv).join(","));
  await sb.from("ts_usage_events").insert({ user_id: user.id, kind: "export", amount: rows.length });
  return new NextResponse([head.map(csv).join(","), ...rows].join("\n"), { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="talentseekr-export.csv"' } });
}
