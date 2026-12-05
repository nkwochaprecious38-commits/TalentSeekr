import type { Metadata } from "next";
import { getCtx } from "@/lib/ctx";
import OutreachClient from "./OutreachClient";
import { SetupBanner, PageHead } from "@/components/app/Bits";
export const metadata: Metadata = { title: "Outreach" };
export default async function Page() {
  const c = await getCtx();
  const [seqs, projects, sends] = c.ready ? await Promise.all([
    c.sb.from("ts_sequences").select("id, name, steps, status, project_id, created_at").order("created_at", { ascending: false }),
    c.sb.from("ts_projects").select("id, name").order("created_at", { ascending: false }),
    c.sb.from("ts_sequence_sends").select("sequence_id, status"),
  ]) : [null, null, null];
  return (<>{!c.ready && <SetupBanner />}<PageHead title="Outreach" sub="Compose multi-channel sequences with AI, then queue them for your shortlist." />
    <OutreachClient ready={c.ready} seqs={(seqs?.data ?? []) as any} projects={(projects?.data ?? []) as any} sends={(sends?.data ?? []) as any} /></>);
}
