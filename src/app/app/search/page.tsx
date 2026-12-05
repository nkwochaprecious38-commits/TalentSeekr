import type { Metadata } from "next";
import { getCtx } from "@/lib/ctx";
import SearchClient from "./SearchClient";
import { SetupBanner, PageHead } from "@/components/app/Bits";
export const metadata: Metadata = { title: "Search" };
export default async function Page() {
  const c = await getCtx();
  return (<>{!c.ready && <SetupBanner />}<PageHead title="Search" sub="Describe who you’re looking for in plain language." /><SearchClient ready={c.ready} /></>);
}
