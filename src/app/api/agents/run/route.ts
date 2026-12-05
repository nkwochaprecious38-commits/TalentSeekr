import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { parseWithGemini, parseWithRules, runSearch } from "@/lib/search";
import { seedCandidates } from "@/lib/seed-candidates";
import type { Candidate } from "@/lib/types";

export async function POST(req: Request) {
  const sb = await createClient(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const p = z.object({ agentId: z.string().uuid() }).safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Invalid agent." }, { status: 400 });
  const { data: agent, error } = await sb.from("ts_agents").select("*").eq("id", p.data.agentId).maybeSingle();
  if (error || !agent) return NextResponse.json({ error: "Agent not found." }, { status: 404 });
  if (agent.status !== "active") return NextResponse.json({ error: "Agent is paused." }, { status: 409 });

  const filters = agent.filters ?? (await parseWithGemini(agent.role_brief)) ?? parseWithRules(agent.role_brief);
  const { data } = await sb.from("ts_candidates").select("id, full_name, title, headline, company, city, country, location, seniority, years_experience, skills, industries, education, summary, linkedin_url, signals, source").limit(2000);
  const all = (data?.length ? data : seedCandidates()) as unknown as Candidate[];
  const { results } = runSearch(all, filters, 25);
  const good = results.filter((r) => r.score >= 70);

  // ensure a project to hold the review queue
  let projectId = agent.project_id as string | null;
  if (!projectId) {
    const { data: proj } = await sb.from("ts_projects").insert({ user_id: user.id, name: `${agent.name} — review queue`, query: agent.role_brief, filters }).select("id").single();
    projectId = proj?.id ?? null; if (projectId) await sb.from("ts_agents").update({ project_id: projectId }).eq("id", agent.id);
  }
  let added = 0;
  if (projectId && good.length) {
    const status = agent.autonomy === "hands_off" ? "shortlisted" : "agent_review";
    const { data: ins } = await sb.from("ts_project_candidates").upsert(good.map((g) => ({ user_id: user.id, project_id: projectId, candidate_id: g.id, score: g.score, status, notes: g.reasons.join(" · ") })), { onConflict: "project_id,candidate_id", ignoreDuplicates: true }).select("id");
    added = ins?.length ?? 0;
  }
  await sb.from("ts_agents").update({ last_run_at: new Date().toISOString(), last_found: added }).eq("id", agent.id);
  await sb.from("ts_usage_events").insert({ user_id: user.id, kind: "agent_run", amount: 1 });
  if (added) await sb.from("ts_notifications").insert({ user_id: user.id, title: `${agent.name}: ${added} profiles ready`, body: "New candidates are waiting for review in your queue." });
  return NextResponse.json({ ok: true, evaluated: all.length, matched: good.length, added, projectId });
}
