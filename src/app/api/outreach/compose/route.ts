import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const Body = z.object({ role: z.string().trim().min(2).max(120), company: z.string().trim().max(120).default("our team"), sender: z.string().trim().max(80).default("Alex"), pitch: z.string().trim().max(600).default(""), tone: z.enum(["friendly", "professional", "direct"]).default("friendly"), instruction: z.string().trim().max(400).optional() });
const Steps = z.array(z.object({ channel: z.enum(["email", "linkedin", "call"]), subject: z.string().optional(), body: z.string(), delay_days: z.number().int().min(0).max(30) })).min(1).max(6);

function template(b: z.infer<typeof Body>) {
  const t = b.tone === "direct" ? "I'll keep this short." : b.tone === "professional" ? "I hope this message finds you well." : "Hope your week is going well!";
  return [
    { channel: "email" as const, subject: `{{first_name}}, a ${b.role} role at ${b.company}`, delay_days: 0, body: `Hi {{first_name}},\n\n${t} I came across your profile while looking for a ${b.role}, and your work as {{title}} at {{company}} stood out.\n\n{{ai: one sentence on their most relevant experience}}\n\n${b.pitch || `${b.company} is growing and this role has real scope.`}\n\nCould we find 15 minutes this week?\n\nBest,\n${b.sender}` },
    { channel: "linkedin" as const, delay_days: 2, body: `Hi {{first_name}} — I emailed about a ${b.role} role at ${b.company}. Would love to connect.` },
    { channel: "email" as const, subject: `Re: a ${b.role} role at ${b.company}`, delay_days: 4, body: `Hi {{first_name}},\n\nJust floating this back up in case it got buried. Happy to share the full brief if useful.\n\n${b.sender}` },
    { channel: "call" as const, delay_days: 7, body: `Call {{first_name}}: reference the earlier emails, confirm interest, ask about timing.` },
  ];
}

export async function POST(req: Request) {
  const sb = await createClient(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const p = Body.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Tell us the role you're hiring for." }, { status: 400 });
  const b = p.data; const key = process.env.GEMINI_API_KEY;
  let steps = template(b); let generatedBy: "gemini" | "template" = "template";
  if (key) {
    try {
      const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`, {
        method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(20000),
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: "You write concise, human recruiting outreach sequences. Use only these merge tokens: {{first_name}}, {{title}}, {{company}}, and {{ai: instruction}} for per-candidate AI lines. Never invent facts about the company. Return 4 steps: email, linkedin, email, call." }] },
          contents: [{ role: "user", parts: [{ text: JSON.stringify(b) }] }],
          generationConfig: { responseMimeType: "application/json", temperature: 0.7, responseSchema: { type: "ARRAY", items: { type: "OBJECT", properties: { channel: { type: "STRING", enum: ["email", "linkedin", "call"] }, subject: { type: "STRING" }, body: { type: "STRING" }, delay_days: { type: "INTEGER" } }, required: ["channel", "body", "delay_days"] } } },
        }),
      });
      if (r.ok) { const j = await r.json(); const parsed = Steps.safeParse(JSON.parse(j.candidates[0].content.parts[0].text)); if (parsed.success) { steps = parsed.data as any; generatedBy = "gemini"; } }
    } catch {}
  }
  await sb.from("ts_usage_events").insert({ user_id: user.id, kind: "compose", amount: 1 });
  return NextResponse.json({ steps, generatedBy });
}
