import type { Metadata } from "next";
import { getCtx } from "@/lib/ctx";
import SettingsClient from "./SettingsClient";
import { PageHead } from "@/components/app/Bits";
export const metadata: Metadata = { title: "Settings" };
export default async function Page() {
  const c = await getCtx();
  const { data: p } = c.ready ? await c.sb.from("ts_profiles").select("full_name, company, referral_code").eq("id", c.user.id).maybeSingle() : { data: null };
  return (<><PageHead title="Settings" sub="Your profile, security and files." /><SettingsClient ready={c.ready} userId={c.user.id} email={c.user.email || ""} profile={{ full_name: p?.full_name ?? (c.user.user_metadata?.full_name || ""), company: p?.company ?? (c.user.user_metadata?.company || ""), referral: p?.referral_code ?? "" }} /></>);
}
