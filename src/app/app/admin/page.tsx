import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCtx } from "@/lib/ctx";
import AdminClient from "./AdminClient";
import { PageHead } from "@/components/app/Bits";
export const metadata: Metadata = { title: "Admin" };
export default async function Page() { const c = await getCtx(); if (!c.isAdmin) notFound(); return (<><PageHead title="Admin" sub="Manually activate a plan after you’ve verified a payment in Selar." /><AdminClient /></>); }
