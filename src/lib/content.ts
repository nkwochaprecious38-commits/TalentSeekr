// All marketing copy for TalentSeekr (original wording; structure mirrors the reference audit).

export const SELAR = {
  starter: process.env.NEXT_PUBLIC_SELAR_STARTER_URL || "https://selar.com/47plan?currency=USD",
  growth: process.env.NEXT_PUBLIC_SELAR_GROWTH_URL || "https://selar.com/57plan?currency=USD",
  business: process.env.NEXT_PUBLIC_SELAR_BUSINESS_URL || "https://selar.com/97plan?currency=USD",
};

export type PlanId = "free" | "starter" | "growth" | "business";

export const PLANS: {
  id: PlanId; name: string; price: number; blurb: string; popular?: boolean; cta: string; href: string;
  features: string[]; lead: string; searches: number; contactCredits: number; exportCredits: number; seats: number;
}[] = [
  { id: "free", name: "Free", price: 0, cta: "Get started", href: "/signup", lead: "", searches: 10, contactCredits: 5, exportCredits: 0, seats: 1,
    blurb: "Take TalentSeekr for a spin and see AI-powered people search first-hand.",
    features: ["10 free searches / month", "AI email templates", "Spin up a TalentSeekr Agent"] },
  { id: "starter", name: "Starter", price: 47, cta: "Choose Starter", href: SELAR.starter, lead: "Everything in Free, and:", searches: 9999, contactCredits: 500, exportCredits: 500, seats: 1,
    blurb: "Self-serve plan with unlimited searches — ideal for independent recruiters.",
    features: ["Unlimited searches", "500 contact credits (email + phone)", "500 export credits", "Unlimited projects", "Email outreach + AI templates"] },
  { id: "growth", name: "Growth", price: 57, popular: true, cta: "Choose Growth", href: SELAR.growth, lead: "Everything in Starter, and:", searches: 9999, contactCredits: 1500, exportCredits: 1500, seats: 5,
    blurb: "Collaborative workspace for small teams, agencies and startups.",
    features: ["Talent Insights", "1,500 contact credits (email + phone)", "1,500 export credits", "Up to 5 seats", "3 mailboxes per user"] },
  { id: "business", name: "Business", price: 97, cta: "Choose Business", href: SELAR.business, lead: "Everything in Growth, and:", searches: 9999, contactCredits: 9999, exportCredits: 9999, seats: 25,
    blurb: "Full-access plan for larger teams and recruiting agencies.",
    features: ["Onboarding and training", "Unlimited contact credits", "Usage analytics", "Hiring-manager seats", "ATS / CRM integrations", "TalentSeekr Agents included", "6 mailboxes per user", "Priority support"] },
];

export const FAQS = [
  { q: "Who is TalentSeekr for?", a: "Anyone hiring for hard-to-find talent: in-house recruiters, sourcers, founders hiring their first ten people, and staffing agencies of every size. If you spend your week hunting for profiles, TalentSeekr was built for you." },
  { q: "Can I try TalentSeekr for free?", a: "Yes. Create an account and you can start searching straight away — no card needed. The Free plan includes a monthly allowance of searches so you can judge the quality of results first." },
  { q: "Can I use TalentSeekr with my team?", a: "Team workspaces are available on the Growth and Business plans. Share projects, shortlist together, and coordinate outreach campaigns without stepping on each other's toes." },
  { q: "How long does setup take?", a: "About a minute. Sign up, describe who you're looking for, and your first ranked candidate list appears. ATS and CRM connections take a little longer and are handled by our team on Business." },
  { q: "Does TalentSeekr cover candidates globally?", a: "TalentSeekr is designed around a multi-source candidate graph. Coverage depends on which data connectors are enabled for your workspace — talk to us about the regions that matter to you." },
  { q: "Will it work with my ATS or CRM?", a: "We support direct links to the major applicant tracking systems and CRMs, and you can always export a clean CSV in seconds. If your tool is missing, tell us and we'll share an ETA." },
];

export const STATS = [
  { v: "5x", l: "recruiter efficiency" }, { v: "3x", l: "more outreach replies" },
  { v: "75%", l: "reduction in time-to-fill" }, { v: "3M", l: "candidates engaged" },
];

export const TRUST = ["Northwind", "Lumora", "Veridian", "Kestrel", "Pelican Labs", "Orbitly", "Helix&Co", "Brightpath", "Monarch", "Fieldstone"];

export const CUSTOMERS = [
  { slug: "lumora", name: "Lumora", title: "How Lumora built a sourcing engine for hypergrowth", person: "Priya Raman", role: "Sourcing Lead",
    stats: [["2.4x", "more qualified leads"], ["11 days", "average time to first slate"], ["68%", "less manual review"]],
    quote: "We stopped juggling six tabs. One prompt gives us a ranked pool and the reasoning behind every match.",
    summary: "A fast-scaling product team replaced manual boolean sourcing with natural-language search and calibrated agents.",
    challenge: "Lumora was hiring across engineering, design and go-to-market at the same time with a two-person talent team. Boolean strings were slow, brittle and different for every recruiter.",
    solution: "The team moved every req to a TalentSeekr project: intake notes feed the search, AI scoring ranks profiles, and sequences go out from the hiring manager's own mailbox.",
    result: "Time to first candidate slate dropped from weeks to days, and reply rates doubled once outreach was tailored by AI commands." },
  { slug: "northwind-health", name: "Northwind Health", title: "How Northwind Health made 7 executive hires in 8 months", person: "Marcus Hale", role: "VP of People",
    stats: [["7", "executive hires"], ["8 months", "end to end"], ["3x", "reply rate"]],
    quote: "Executive search used to mean agencies and long retainers. Now our own team maps the market in an afternoon.",
    summary: "A healthcare scale-up mapped senior leadership markets in-house with Talent Insights and agent-driven outreach.",
    challenge: "Senior leaders are rarely active job seekers and rarely listed in obvious places, so referrals alone were not enough.",
    solution: "Talent Insights revealed where target leaders sat by company stage and tenure. Agents drafted warm, personalised messages that the VP reviewed before sending.",
    result: "Seven executive hires closed in eight months without a retained search firm." },
  { slug: "fieldstone", name: "Fieldstone", title: "How Fieldstone cut sourcing time in half", person: "Dana Whitfield", role: "Lead Recruiter",
    stats: [["50%", "less sourcing time"], ["4", "recruiters, one workspace"], ["2 days", "to full rollout"]],
    quote: "Our recruiters get their evenings back. The shortlist is there in the morning, already ranked.",
    summary: "A logistics marketplace gave every recruiter an always-on sourcing agent.",
    challenge: "High-volume hiring across regions meant recruiters spent most of their day screening profiles instead of talking to candidates.",
    solution: "Each recruiter runs a TalentSeekr Agent per role. Agents calibrate on a handful of reviews and surface only high-signal profiles.",
    result: "Sourcing time was cut in half, and recruiters now spend the saved hours on conversations." },
  { slug: "orbitly", name: "Orbitly", title: "How Orbitly sources 100+ qualified candidates a week", person: "Joel Mensah", role: "Founding Head of Talent",
    stats: [["100+", "qualified leads / week"], ["1", "person talent team"], ["35%", "interview rate"]],
    quote: "A one-person talent function now has the output of a small agency.",
    summary: "A startup's lone recruiter scaled output with sequences and analytics.",
    challenge: "With one recruiter and a long list of open roles, outreach quality kept slipping as volume rose.",
    solution: "Sequences with AI personalisation and per-step analytics let the team see which message actually lands, and improve it weekly.",
    result: "Weekly qualified candidate flow passed 100 without adding headcount." },
];

export const INTEGRATIONS = [
  { slug: "greenhouse", name: "Greenhouse", kind: "ATS", blurb: "Push shortlisted candidates into Greenhouse jobs without a single CSV." },
  { slug: "lever", name: "Lever", kind: "ATS", blurb: "Create Lever opportunities straight from a TalentSeekr project." },
  { slug: "ashby", name: "Ashby", kind: "ATS", blurb: "Sync candidates and stages with Ashby so pipelines never drift." },
  { slug: "workday", name: "Workday", kind: "ATS", blurb: "Enterprise-grade candidate sync for Workday Recruiting." },
  { slug: "bullhorn", name: "Bullhorn", kind: "CRM", blurb: "Built for agencies: send placements and prospects to Bullhorn." },
  { slug: "recruiterflow", name: "Recruiterflow", kind: "CRM", blurb: "Keep Recruiterflow pipelines current from every search." },
];

export const ATS_LIST = ["Greenhouse", "Lever", "Ashby", "JobAdder", "Workday", "BambooHR", "Personio", "Oracle Taleo", "Breezy", "JazzHR", "Teamtailor", "SmartRecruiters"];
export const CRM_LIST = ["Salesforce", "HubSpot", "Zoho", "Close", "Pipedrive", "Affinity", "Copper", "Bullhorn", "Recruiterflow"];

export const HOME_FEATURES = {
  align: { eyebrow: "Intake & Talent Insights", title: "Strategize your search with your hiring manager", body: "Kick off every req with a live intake that shows the candidate pool as you talk. Agree on expectations in the room and begin sourcing on solid ground.", cta: "Run your intake" },
  search: { eyebrow: "Precision Search", title: "Search for top talent in plain language", body: "Describe the person you need and TalentSeekr turns it into filters, then returns a ranked pool you can review in seconds, with every hiring signal in view.", cta: "Try your first search" },
  engage: { eyebrow: "Outreach", title: "Reach out across channels with the right message", body: "Build sequences that adapt to each recipient. Mix email, social and call steps so every channel works for you and replies go up.", cta: "Build a sequence" },
};

export const AGENT_POINTS = [
  { t: "Learning & Context Intelligence", d: "Your Agent reads the job description, intake notes and past hires the moment a req opens, and sharpens with every search so you never start from zero." },
  { t: "Conversational Calibration", d: "Begin with a short prompt and a few candidate reviews. The Agent adjusts live, so every batch lands closer to the hire you imagine." },
  { t: "Automated Outreach", d: "The Agent writes, follows up and tracks replies in your voice. You approve the copy, so every message still feels human." },
];

export const SEARCH_CORE = [
  ["Find top talent, automatically", "Type who you want. TalentSeekr converts it into a high-precision search across every connected source and shows the full pool in seconds."],
  ["Calibrated to your hiring goals", "Slice by seniority, skills, role, activity and education. Live filters let you tune the pool and lift quality quickly."],
  ["AI-written summaries", "Each profile opens with a short summary of relevant skills, experience and exactly why they fit your brief — hours of reading saved."],
  ["Exportable lists & tags", "Group people into lists, tag by role or stage, and export to your ATS so hiring managers see the same picture you do."],
  ["Social & technical signals", "Activity from code hosts, publications and talks helps you prioritise candidates most likely to engage."],
  ["Instant previews", "Hover over any candidate to see skills, experience and AI insights immediately, with no back-and-forth."],
];
export const OUTREACH_CORE = [
  ["Sequence composer", "Start from proven patterns and refine by chatting. The composer drafts from your role context until the message sounds like you."],
  ["AI personalisation", "Tokens, AI commands and built-in research tailor each message so hundreds of sends still feel one-to-one."],
  ["Multi-channel sequences", "Combine email, calls and social touches in one cadence and reach candidates where they are most active."],
  ["Outreach analytics", "See opens, replies, interest and bounces by step and channel, and learn from what has worked before."],
  ["Send on behalf of", "Connect a hiring manager's mailbox and send from them, choosing sender and timing per candidate."],
  ["Outbox & reply management", "Follow every step, filter by campaign or sender, and rely on sequences pausing automatically when someone replies."],
];
export const AGENT_CORE = [
  ["Search calibration", "Describe the role in words. Your Agent builds a precise search through conversation — no Boolean required."],
  ["Intelligent candidate analysis", "Agents score every profile against your criteria and team preferences, then surface only the high-signal ones."],
  ["Personalised outreach", "Custom emails with dynamic fields and context make automated outreach read like a handwritten note."],
  ["Real-time performance tracking", "One dashboard for sourcing activity, response rates and ownership across all active agents."],
  ["Flexible autonomy settings", "Run fully hands-off or add manual checkpoints at shortlist and sequencing. You choose the level of control."],
  ["Multi-agent flexibility", "Deploy several agents at once across different openings, each with its own search, evaluation and outreach logic."],
];
export const AGENT_PILLARS = [
  ["Context intelligence layer", "Before sourcing a single profile, your Agent gathers context from your ATS, documents, intake calls and earlier searches so it understands the role the way your team does."],
  ["Talent market mapping", "Agents simulate the market across skills, titles and company stage to find the biggest pool that still meets your bar — and explain how they got there."],
  ["Strategises with you", "Shift priorities mid-search and recalibrate by chatting, like you would with a sourcing teammate. Context is never lost."],
  ["Builds your outreach strategy", "Agents write in your team's voice, weave in company selling points and tailor messages so you engage talent sooner."],
];
export const ENTERPRISE = [
  ["SOC 2-aligned controls", "Candidate and company data are protected by encryption in transit and at rest, with row-level access control on every record."],
  ["SSO & access control", "Role-based permissions decide who can search, export and send. SSO is available on Business."],
  ["ATS integrations", "Connect Greenhouse, Lever, Ashby and more so records move without manual exports."],
];
export const QUOTES = [
  { q: "We've tried a lot of recruiting platforms. The results here are strong and aligned with what I look for. The filters — I'm obsessed.", n: "Brenda Tern", r: "Head of Recruiting, Monarch" },
  { q: "We made three hires through the platform already. Not easy roles in the markets we hire in.", n: "Tiffany Melo", r: "Director of People, Pelican Labs" },
  { q: "One of the executives actually came through a referral. We'd already messaged that person — I felt vindicated.", n: "Justin Wade", r: "Head of Talent, Helix&Co" },
  { q: "The agents save me at least 30 hours a week as a full-cycle recruiter. It's not just efficiency — it's peace of mind.", n: "Valentina Miner", r: "Full-Cycle Recruiter, Brightpath" },
  { q: "We went from 20 to 60 headcount in a single quarter with one full-time recruiter. Agents were a big part of that.", n: "Jordan Kindler", r: "COO, Kestrel" },
];

export const CAREERS = [
  { t: "Senior Full-Stack Engineer", team: "Engineering", loc: "Remote — Africa / Europe" },
  { t: "Machine Learning Engineer, Ranking", team: "AI", loc: "Remote" },
  { t: "Product Designer", team: "Design", loc: "Remote" },
  { t: "Customer Success Manager", team: "Customer", loc: "Lagos / Remote" },
  { t: "Growth Marketing Lead", team: "Marketing", loc: "Remote" },
  { t: "Data Partnerships Manager", team: "Partnerships", loc: "Remote" },
];
export const BLOG = [
  { slug: "natural-language-sourcing", t: "Why Boolean strings are dying (and what replaces them)", d: "A practical look at plain-language sourcing and how to write briefs that rank well." },
  { slug: "intake-calls", t: "The 20-minute intake call that halves your time to slate", d: "A template for aligning with hiring managers while the candidate pool updates live." },
  { slug: "outreach-benchmarks", t: "Outreach benchmarks: what a good reply rate looks like", d: "Open, click and reply rates by step, and how to improve each one." },
  { slug: "agents-playbook", t: "A playbook for working with sourcing agents", d: "How to calibrate, when to add checkpoints, and how to measure impact." },
];
