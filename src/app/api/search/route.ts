import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { parseWithGemini, parseWithRules, runSearch, FiltersSchema } from "@/lib/search";
import { seedCandidates } from "@/lib/seed-candidates";
import { getPlanAndUsage, planInfo } from "@/lib/plan";
import type { Candidate, SearchResponse } from "@/lib/types";

const Body = z.object({ query: z.string().trim().min(2).max(500), filters: FiltersSchema.optional() });

export async function POST(req: Request) {
  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in to search." }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Describe who you're looking for (2–500 characters)." }, { status: 400 });

  // Plan limits (free = 10 searches / month)
  const usage = await getPlanAndUsage(sb, user.id);
  if (usage.ready) {
    const limit = planInfo(usage.plan).searches; const used = (usage as any).month?.search ?? 0;
    if (used >= limit) return NextResponse.json({ error: `You've used all ${limit} searches on the ${planInfo(usage.plan).name} plan this month. Upgrade to keep searching.`, code: "limit" }, { status: 402 });
  }

  // 1. understand the brief
  let filters = parsed.data.filters ?? null; let parsedBy: "gemini" | "rules" = "rules";
  if (!filters) { const g = await parseWithGemini(parsed.data.query); if (g) { filters = g; parsedBy = "gemini"; } else filters = parseWithRules(parsed.data.query); }

  // 2. load candidates (database first, bundled sample as fallback)
  let all: Candidate[] = []; let dataSource: "database" | "sample" = "database";
  const { data, error } = await sb.from("ts_candidates").select("id, full_name, title, headline, company, city, country, location, seniority, years_experience, skills, industries, education, summary, linkedin_url, signals, source").limit(2000);
  if (error || !data?.length) { all = seedCandidates(); dataSource = "sample"; } else all = data as unknown as Candidate[];

  // 3. deterministic ranking
  const out = runSearch(all, filters);
  if (usage.ready) await sb.from("ts_usage_events").insert({ user_id: user.id, kind: "search", amount: 1, meta: { q: parsed.data.query } });
  const body: SearchResponse = { filters, parsedBy, dataSource, ...out };
  return NextResponse.json(body);
}
