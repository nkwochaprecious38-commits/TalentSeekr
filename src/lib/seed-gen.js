// Deterministic generator for FICTIONAL sample candidates (no real people). Used by the app fallback and by scripts/gen-seed.mjs.
function mulberry(a) { return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const first = ["Amara","Chidi","Zainab","Kwame","Lerato","Tunde","Naledi","Femi","Aisha","Kofi","Thandi","Emeka","Fatima","Sipho","Ngozi","Yusuf","Abena","Dean","Krystal","Wade","Jenna","Ethan","Priya","Marcus","Sofia","Liam","Mei","Noah","Ines","Omar","Hana","Lucas","Elena","Arjun","Chloe","Mateo","Yara","Ravi","Isla","Tariq"];
const last = ["Okafor","Adeyemi","Mensah","Dlamini","Nkosi","Bello","Abubakar","Owusu","Mwangi","Okeke","Wiegand","Han","Walter","Alvarez","Chen","Raman","Hale","Ruiz","Novak","Kim","Silva","Haddad","Ito","Moreau","Patel","Santos","Fischer","Khan","Wright","Eze"];
export const COMPANIES = ["Acme","Stark Systems","Globex","Initech","Virtucon","Northwind","Lumora","Kestrel","Orbitly","Helix Labs","Brightpath","Monarch","Pelican Labs","Fieldstone","Veridian","Paystack-like Pay","Quill","Horizon","Verse","Cape Analytics"];
const LOCS = [["Lagos","Nigeria"],["Nairobi","Kenya"],["Accra","Ghana"],["Cape Town","South Africa"],["San Francisco","United States"],["Austin","United States"],["New York","United States"],["Toronto","Canada"],["London","United Kingdom"],["Berlin","Germany"],["Sydney","Australia"],["Bengaluru","India"],["Remote","Global"]];
const ROLES = {
  "Software Engineer": { sk: ["Python","TypeScript","React","Node.js","AWS","PostgreSQL","Go","Kubernetes","GraphQL","Docker"], ind: ["SaaS","Fintech","Healthtech","E-commerce"] },
  "Backend Engineer": { sk: ["Go","Python","PostgreSQL","Kafka","AWS","Distributed systems","Redis","Java"], ind: ["Fintech","SaaS","Logistics"] },
  "Frontend Engineer": { sk: ["React","TypeScript","CSS","Next.js","Accessibility","GraphQL","Figma"], ind: ["SaaS","E-commerce","Media"] },
  "Data Scientist": { sk: ["Python","Machine learning","SQL","Statistics","PyTorch","Experimentation","Spark"], ind: ["Fintech","Healthtech","Climate","SaaS"] },
  "Product Manager": { sk: ["Roadmapping","User research","Analytics","SQL","Stakeholder management","Experimentation"], ind: ["SaaS","Fintech","Marketplaces"] },
  "Sales Manager": { sk: ["Enterprise sales","Negotiation","Salesforce","Team leadership","Forecasting","SaaS sales"], ind: ["SaaS","Fintech","Logistics"] },
  "Account Executive": { sk: ["Outbound","Negotiation","Salesforce","Discovery","Closing","Pipeline management"], ind: ["SaaS","Fintech","HR tech"] },
  "Marketing Manager": { sk: ["SEO","Content strategy","Paid acquisition","Analytics","Brand","Lifecycle marketing"], ind: ["SaaS","E-commerce","Media"] },
  "Product Designer": { sk: ["Figma","Prototyping","User research","Design systems","Interaction design"], ind: ["SaaS","Fintech","Healthtech"] },
  "DevOps Engineer": { sk: ["Kubernetes","Terraform","AWS","CI/CD","Observability","Linux","Python"], ind: ["SaaS","Fintech","Cloud"] },
  "Data Analyst": { sk: ["SQL","Python","Tableau","Excel","Statistics","dbt","Looker"], ind: ["Fintech","E-commerce","SaaS"] },
  "Recruiter": { sk: ["Sourcing","Boolean search","Interviewing","Employer branding","ATS","Negotiation"], ind: ["HR tech","Staffing","SaaS"] },
};
const LEVELS = [["Junior",1,3],["Mid",3,6],["Senior",6,10],["Staff",9,14],["Lead",8,13],["Principal",12,18]];
const EDU = ["BSc Computer Science","MSc Data Science","BA Economics","MBA","BEng Software Engineering","BSc Statistics","BA Design","BSc Information Systems"];
const pick = (r, a) => a[Math.floor(r() * a.length)];
const slug = (s) => s.toLowerCase().replace(/[^a-z]+/g, "");

export function generateCandidates(n = 96) {
  const r = mulberry(20260);
  const roles = Object.keys(ROLES); const out = [];
  for (let i = 0; i < n; i++) {
    const fn = pick(r, first), ln = pick(r, last); const role = roles[i % roles.length];
    const [lvl, lo, hi] = pick(r, LEVELS); const yrs = Math.round(lo + r() * (hi - lo));
    const [city, country] = pick(r, LOCS); const company = pick(r, COMPANIES);
    const spec = ROLES[role];
    const skills = [...spec.sk].sort(() => r() - 0.5).slice(0, 4 + Math.floor(r() * 3));
    const industries = [...spec.ind].sort(() => r() - 0.5).slice(0, 1 + Math.floor(r() * 2));
    const title = ["Staff","Lead","Principal"].includes(lvl) ? `${lvl} ${role}` : lvl === "Mid" ? role : `${lvl} ${role}`;
    const name = `${fn} ${ln}`;
    out.push({
      id: `00000000-0000-4000-8000-${String(i + 1).padStart(12, "0")}`,
      full_name: name, title, headline: `${title} at ${company}`, company, city, country,
      location: city === "Remote" ? "Remote" : `${city}, ${country}`, seniority: lvl, years_experience: yrs, skills, industries,
      education: pick(r, EDU),
      summary: `${name} is a ${title.toLowerCase()} based in ${city === "Remote" ? "a remote setup" : city} with ${yrs} years of experience across ${industries.join(" and ").toLowerCase()}. Strengths include ${skills.slice(0, 3).join(", ")}. Currently at ${company}, with a record of shipping work that moves core business metrics.`,
      linkedin_url: `https://example.com/in/${slug(fn)}-${slug(ln)}-${i + 1}`,
      email: `${slug(fn)}.${slug(ln)}${i + 1}@example.com`, phone: `+1 555 01${String(10 + (i % 90)).padStart(2, "0")}`,
      signals: { github: r() > 0.55, publications: r() > 0.8, speaker: r() > 0.85, open_to_work: r() > 0.7 },
      source: "sample",
    });
  }
  return out;
}
