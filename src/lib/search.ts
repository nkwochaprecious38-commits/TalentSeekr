import { z } from "zod";
import type { Candidate, Filters, Insights, Scored } from "./types";

const VOCAB_TITLES = ["software engineer","backend engineer","frontend engineer","data scientist","product manager","sales manager","account executive","marketing manager","product designer","devops engineer","data analyst","recruiter","engineer","designer","scientist","analyst","manager"];
const SENIORITY = ["junior","mid","senior","staff","lead","principal"];
const INDUSTRIES = ["fintech","saas","healthtech","e-commerce","logistics","media","climate","marketplaces","hr tech","staffing","cloud"];
const LOCS = ["lagos","nairobi","accra","cape town","san francisco","austin","new york","toronto","london","berlin","sydney","bengaluru","remote","nigeria","kenya","ghana","south africa","united states","canada","united kingdom","germany","australia","india"];
const SKILLS = ["python","typescript","react","node.js","aws","postgresql","go","kubernetes","graphql","docker","kafka","redis","java","sql","machine learning","statistics","pytorch","spark","figma","seo","salesforce","negotiation","terraform","tableau","dbt","looker","css","next.js","roadmapping","user research","analytics","sourcing","boolean search","enterprise sales","design systems","observability","distributed systems"];

export const FiltersSchema = z.object({
  titles: z.array(z.string()).default([]), locations: z.array(z.string()).default([]), skills: z.array(z.string()).default([]),
  industries: z.array(z.string()).default([]), seniority: z.string().nullable().default(null), minYears: z.number().nullable().default(null), keywords: z.array(z.string()).default([]),
});
const has = (q: string, w: string) => new RegExp(`(^|[^a-z])${w.replace(/[.+]/g, "\\$&")}([^a-z]|$)`, "i").test(q);
const cap = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase());

/** Deterministic fallback parser: maps plain language onto filters using a known vocabulary. */
export function parseWithRules(query: string): Filters {
  const q = query.toLowerCase();
  const titles = VOCAB_TITLES.filter((t) => has(q, t) || has(q, t + "s")).filter((t, _, a) => !a.some((o) => o !== t && o.includes(t) && o.length > t.length));
  const yrs = q.match(/(\d{1,2})\s*\+?\s*(?:years|yrs|y)\b/);
  return {
    titles: titles.map(cap), locations: LOCS.filter((l) => has(q, l)).map(cap), skills: SKILLS.filter((s) => has(q, s)).map(cap),
    industries: INDUSTRIES.filter((i) => has(q, i)).map(cap), seniority: (SENIORITY.find((s) => has(q, s)) && cap(SENIORITY.find((s) => has(q, s))!)) || null,
    minYears: yrs ? parseInt(yrs[1], 10) : null, keywords: [],
  };
}

/** Gemini structured extraction. Returns null if no key / failure so callers can fall back. */
export async function parseWithGemini(query: string): Promise<Filters | null> {
  const key = process.env.GEMINI_API_KEY; if (!key) return null;
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: "You convert a recruiter's plain-language candidate brief into search filters. Only extract what the brief states. Title-case values. seniority must be one of Junior, Mid, Senior, Staff, Lead, Principal or null." }] },
        contents: [{ role: "user", parts: [{ text: query }] }],
        generationConfig: { responseMimeType: "application/json", temperature: 0, responseSchema: { type: "OBJECT", properties: {
          titles: { type: "ARRAY", items: { type: "STRING" } }, locations: { type: "ARRAY", items: { type: "STRING" } }, skills: { type: "ARRAY", items: { type: "STRING" } },
          industries: { type: "ARRAY", items: { type: "STRING" } }, seniority: { type: "STRING", nullable: true }, minYears: { type: "NUMBER", nullable: true }, keywords: { type: "ARRAY", items: { type: "STRING" } } } } },
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return null;
    const j = await res.json(); const text = j?.candidates?.[0]?.content?.parts?.[0]?.text;
    return FiltersSchema.parse(JSON.parse(text));
  } catch { return null; }
}

const lc = (s: string) => s.toLowerCase();
/** Deterministic weighted scoring with human-readable reasons. */
export function scoreCandidate(c: Candidate, f: Filters): Scored {
  let got = 0, max = 0; const reasons: string[] = [];
  const add = (w: number, ok: boolean, why?: string) => { max += w; if (ok) { got += w; if (why) reasons.push(why); } };
  if (f.titles.length) { const ok = f.titles.some((t) => lc(c.title).includes(lc(t)) || lc(t).includes(lc(c.title.replace(/^(junior|senior|staff|lead|principal)\s/i, "")))); add(30, ok, `Title matches “${c.title}”`); }
  if (f.locations.length) add(20, f.locations.some((l) => lc(c.location).includes(lc(l)) || lc(c.country).includes(lc(l)) || lc(c.city).includes(lc(l))), `Based in ${c.location}`);
  if (f.skills.length) { const m = f.skills.filter((s) => c.skills.some((k) => lc(k) === lc(s))); max += 25; got += 25 * (m.length / f.skills.length); if (m.length) reasons.push(`Skills: ${m.join(", ")}`); }
  if (f.industries.length) add(10, f.industries.some((i) => c.industries.some((k) => lc(k) === lc(i))), `Industry: ${c.industries.join(", ")}`);
  if (f.seniority) add(10, lc(c.seniority) === lc(f.seniority), `${c.seniority}-level`);
  if (f.minYears != null) add(15, c.years_experience >= f.minYears, `${c.years_experience} years of experience`);
  const score = max === 0 ? 50 : Math.round((got / max) * 100);
  if (c.signals?.open_to_work) reasons.push("Signals openness to new roles");
  const { email: _e, phone: _p, ...safe } = c;
  return { ...safe, score, fit: score >= 85 ? "Potential Fit" : score >= 60 ? "Good Match" : "Not a Match", reasons };
}

const tally = (arr: string[]) => Object.entries(arr.reduce<Record<string, number>>((m, k) => ((m[k] = (m[k] || 0) + 1), m), {})).sort((a, b) => b[1] - a[1]);
export function buildInsights(list: Candidate[]): Insights {
  const n = list.length || 1;
  return { locations: tally(list.map((c) => c.location)).slice(0, 6) as [string, number][], skills: tally(list.flatMap((c) => c.skills)).slice(0, 8) as [string, number][],
    avgTenure: Math.round((list.reduce((a, c) => a + Math.max(1, c.years_experience / 3.2), 0) / n) * 10) / 10, seniority: tally(list.map((c) => c.seniority)) as [string, number][] };
}
export function runSearch(all: Candidate[], f: Filters, limit = 50) {
  const scored = all.map((c) => ({ c, s: scoreCandidate(c, f) })).filter((x) => x.s.score >= 40 || (!f.titles.length && !f.skills.length && !f.locations.length));
  scored.sort((a, b) => b.s.score - a.s.score || b.c.years_experience - a.c.years_experience);
  return { total: scored.length, results: scored.slice(0, limit).map((x) => x.s), insights: buildInsights(scored.map((x) => x.c)) };
}
