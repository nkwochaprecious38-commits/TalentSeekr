// Usage: node scripts/gen-seed.mjs > supabase/seed.sql
import { generateCandidates } from "../src/lib/seed-gen.js";
const q = (s) => `'${String(s).replace(/'/g, "''")}'`;
const arr = (a) => `array[${a.map(q).join(",")}]::text[]`;
console.log("-- Fictional sample candidates (generated). Safe to re-run.\n");
for (const c of generateCandidates(96)) {
  console.log(`insert into public.candidates (id, full_name, title, headline, company, city, country, location, seniority, years_experience, skills, industries, education, summary, linkedin_url, email, phone, signals, source) values (${q(c.id)}, ${q(c.full_name)}, ${q(c.title)}, ${q(c.headline)}, ${q(c.company)}, ${q(c.city)}, ${q(c.country)}, ${q(c.location)}, ${q(c.seniority)}, ${c.years_experience}, ${arr(c.skills)}, ${arr(c.industries)}, ${q(c.education)}, ${q(c.summary)}, ${q(c.linkedin_url)}, ${q(c.email)}, ${q(c.phone)}, ${q(JSON.stringify(c.signals))}::jsonb, 'sample') on conflict (id) do nothing;`);
}
