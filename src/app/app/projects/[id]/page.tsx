import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCtx } from "@/lib/ctx";
import ProjectClient from "./ProjectClient";
export const metadata: Metadata = { title: "Project" };
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const c = await getCtx();
  const { data: project } = await c.sb.from("ts_projects").select("id, name, query").eq("id", id).maybeSingle(); if (!project) notFound();
  const { data: rows } = await c.sb.from("ts_project_candidates").select("id, status, score, notes, candidates:ts_candidates(id, full_name, headline, location, skills, years_experience)").eq("project_id", id).order("score", { ascending: false });
  return (<><Link href="/app/projects" className="mb-4 inline-block text-[14px] text-muted hover:text-ink">← Projects</Link><ProjectClient project={project} rows={(rows ?? []) as any} canExport={c.info.exportCredits > 0} /></>);
}
