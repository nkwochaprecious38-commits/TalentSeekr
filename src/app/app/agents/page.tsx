import type { Metadata } from "next";
import { getCtx } from "@/lib/ctx";
import AgentsClient from "./AgentsClient";
import { SetupBanner, PageHead } from "@/components/app/Bits";
export const metadata: Metadata = { title: "Agents" };
export default async function Page() {
  const c = await getCtx();
  const { data } = c.ready ? await c.sb.from("ts_agents").select("id, name, role_brief, autonomy, status, project_id, last_run_at, last_found").order("created_at", { ascending: false }) : { data: null };
  return (<>{!c.ready && <SetupBanner />}<PageHead title="Agents" sub="Always-on sourcing. Describe a role once; the agent searches and queues the best profiles." /><AgentsClient ready={c.ready} agents={(data ?? []) as any} /></>);
}
