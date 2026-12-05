import { Search, SlidersHorizontal, MapPin, Mail, Phone, Linkedin, Check, Sparkles, Bot, Loader2, Send, Users } from "lucide-react";

const people = [
  { n: "Dean Wiegand", r: "Senior Software Engineer", c: "Acme", s: 100 },
  { n: "Krystal Han", r: "Staff Engineer", c: "Stark", s: 95 },
  { n: "Wade Walter", r: "Software Engineer III", c: "Globex", s: 90 },
  { n: "Jenna Alvarez", r: "Frontend Engineer", c: "Initech", s: 85 },
  { n: "Ethan Chen", r: "Full Stack Engineer", c: "Virtucon", s: 80 },
];
const hue = (s: string) => (s.charCodeAt(0) * 37 + s.length * 11) % 360;
export const Avatar = ({ name, size = 36 }: { name: string; size?: number }) => (
  <span className="grid shrink-0 place-items-center rounded-full font-semibold text-white" style={{ width: size, height: size, fontSize: size * 0.38, background: `hsl(${hue(name)} 45% 52%)` }}>
    {name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
  </span>
);

function Frame({ children, className = "", title }: { children: React.ReactNode; className?: string; title?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-line bg-white shadow-pop ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line bg-tint/60 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff6f61]/70" /><span className="h-2.5 w-2.5 rounded-full bg-[#f6c453]/80" /><span className="h-2.5 w-2.5 rounded-full bg-[#5bd08a]/80" />
        {title && <span className="ml-3 font-mono text-[11px] text-muted">{title}</span>}
      </div>
      {children}
    </div>
  );
}
const Pill = ({ children }: { children: React.ReactNode }) => <span className="rounded-full bg-brand-100 px-2.5 py-1 text-[11.5px] font-medium text-brand-700">{children}</span>;

export function HeroPrompt() {
  return (
    <Frame title="app.talentseekr.com" className="mx-auto max-w-[920px] text-left">
      <div className="grid md:grid-cols-[1fr_1.15fr]">
        <div className="border-b border-line p-5 md:border-b-0 md:border-r">
          <div className="mb-3 flex gap-2 text-[12.5px]"><span className="rounded-full bg-ink px-3 py-1 text-white">Search</span><span className="rounded-full border border-line px-3 py-1 text-muted">Agent</span></div>
          <p className="text-[14px] leading-relaxed text-muted">Tell me who you’re looking for and I’ll map the market, calibrate, and source leads for you…</p>
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-brand/40 bg-brand-50 p-3 text-[14px]"><Search size={16} className="text-brand" />senior backend engineers in Lagos or Nairobi, fintech, 6+ years<span className="ml-0.5 inline-block h-4 w-px animate-pulse bg-brand" /></div>
          <div className="mt-4 flex flex-wrap gap-2"><Pill>Backend Engineer</Pill><Pill>Lagos</Pill><Pill>Nairobi</Pill><Pill>Fintech</Pill><Pill>6+ yrs</Pill></div>
        </div>
        <div className="p-5">
          <div className="mb-3 flex items-center justify-between text-[12.5px] text-muted"><span>Search results (428)</span><span className="flex items-center gap-1"><Sparkles size={13} className="text-brand" />AI ranked</span></div>
          <div className="space-y-2.5">
            {people.slice(0, 4).map((p) => (
              <div key={p.n} className="flex items-center gap-3 rounded-xl border border-line p-2.5">
                <Avatar name={p.n} /><div className="min-w-0 flex-1"><div className="truncate text-[13.5px] font-medium">{p.n}</div><div className="truncate text-[12px] text-muted">{p.r} · {p.c}</div></div>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[12px] font-semibold text-emerald-700">{p.s}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function IntakeMock() {
  const bars = [["San Francisco", 82], ["Toronto", 61], ["Austin", 48], ["New York", 40], ["Remote", 34]];
  return (
    <Frame title="Intake · Sales manager">
      <div className="p-5">
        <div className="mb-4 flex flex-wrap items-center gap-2 text-[13px]"><Pill>Sales manager</Pill><span className="text-muted">in</span><Pill>Toronto</Pill><Pill>+2 more filters</Pill></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-line p-4"><div className="mb-3 text-[12.5px] font-medium">Talent insights</div>
            {bars.map(([l, v]) => <div key={l as string} className="mb-2"><div className="mb-1 flex justify-between text-[11.5px] text-muted"><span>{l}</span><span>{v}</span></div><div className="h-2 rounded-full bg-tint"><div className="h-2 rounded-full bg-gradient-to-r from-brand to-[#a98af0]" style={{ width: `${v}%` }} /></div></div>)}
          </div>
          <div className="rounded-xl border border-line p-4"><div className="mb-3 text-[12.5px] font-medium">Intake notes</div>
            {["Must have managed a team of 5+", "SaaS, mid-market experience", "Open to hybrid", "Comp band approved"].map((t) => <div key={t} className="mb-2 flex items-center gap-2 text-[12.5px] text-muted"><Check size={14} className="text-emerald-500" />{t}</div>)}
            <div className="mt-3 rounded-lg bg-brand-50 p-2.5 text-[12px] text-brand-700">Pool updated live · 1,284 matches</div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function SearchMock() {
  return (
    <Frame title="Search · Software Engineer, San Francisco">
      <div className="p-5">
        <div className="mb-4 flex flex-wrap gap-2 text-[13px]"><Pill>Software Engineer</Pill><Pill>San Francisco</Pill><Pill>+5 more</Pill><span className="ml-auto text-muted">Search results (428)</span></div>
        <div className="space-y-2.5">
          {people.map((p, i) => (
            <div key={p.n} className="flex items-center gap-3 rounded-xl border border-line p-3 transition hover:border-brand/40 hover:shadow-card">
              <Avatar name={p.n} size={40} /><div className="min-w-0 flex-1"><div className="text-[14px] font-medium">{p.n}</div><div className="text-[12.5px] text-muted">{p.r} · {p.c}</div></div>
              <div className="hidden gap-1.5 sm:flex">{["Python", "AWS", "React"].slice(0, 3 - (i % 2)).map((s) => <span key={s} className="chip !py-0.5">{s}</span>)}</div>
              <div className="w-14 text-right"><div className="text-[13px] font-semibold">{p.s}%</div><div className="mt-1 h-1.5 rounded-full bg-tint"><div className="h-1.5 rounded-full bg-brand" style={{ width: `${p.s}%` }} /></div></div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function AutopilotMock() {
  return (
    <Frame title="Autopilot results">
      <div className="p-5">
        <div className="mb-4 flex flex-wrap gap-2 text-[13px]"><Pill>Senior Scientist</Pill><Pill>Australia</Pill><Pill>8+ years</Pill></div>
        <div className="space-y-2.5">
          {[["Senior Technical Director", "Cape.ai", 100, "Potential Fit"], ["Senior Data Scientist", "Horizon", 90, "Good Match"], ["Principal Data Scientist", "Verse", 85, "Good Match"], ["Research Lead", "Quill", 62, "Not a Match"]].map(([r, c, s, m]) => (
            <div key={r as string} className="rounded-xl border border-line p-3">
              <div className="flex items-center justify-between"><div><div className="text-[13.5px] font-medium">{r}</div><div className="text-[12px] text-muted">{c}</div></div><span className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-medium ${m === "Not a Match" ? "bg-rose-50 text-rose-700" : m === "Potential Fit" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{m}</span></div>
              <div className="mt-2 space-y-1 text-[12px] text-muted"><div className="flex items-center gap-1.5"><Check size={12} className="text-emerald-500" />Experience leading research projects</div><div className="flex items-center gap-1.5"><Check size={12} className="text-emerald-500" />Proven record securing research funding</div></div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function InsightsMock() {
  const sk = [["Python", 92], ["Leadership", 74], ["SQL", 66], ["Sales ops", 52], ["Negotiation", 41]];
  return (
    <Frame title="Talent insights">
      <div className="grid gap-4 p-5 sm:grid-cols-2">
        <div className="rounded-xl border border-line p-4"><div className="mb-3 flex items-center gap-1.5 text-[12.5px] font-medium"><MapPin size={14} className="text-brand" />Location</div>
          <div className="relative mx-auto h-32 w-full overflow-hidden rounded-lg bg-tint">
            {[[20, 40, 26], [48, 30, 18], [70, 55, 22], [35, 65, 12], [82, 28, 14]].map(([x, y, r], i) => <span key={i} className="absolute rounded-full bg-brand/40 ring-2 ring-brand/60" style={{ left: `${x}%`, top: `${y}%`, width: r, height: r }} />)}
          </div></div>
        <div className="rounded-xl border border-line p-4"><div className="mb-3 text-[12.5px] font-medium">Top skills</div>
          {sk.map(([l, v]) => <div key={l as string} className="mb-2 flex items-center gap-2 text-[12px]"><span className="w-20 text-muted">{l}</span><div className="h-2 flex-1 rounded-full bg-tint"><div className="h-2 rounded-full bg-brand" style={{ width: `${v}%` }} /></div></div>)}
          <div className="mt-3 flex justify-between text-[12px] text-muted"><span>Avg. tenure</span><b className="text-ink">2.8 yrs</b></div></div>
      </div>
    </Frame>
  );
}

export function SequenceMock() {
  return (
    <Frame title="Sequence composer · 630 recipients">
      <div className="grid md:grid-cols-[170px_1fr]">
        <div className="border-b border-line p-4 md:border-b-0 md:border-r">{["Step 1: Cold outreach", "Step 2: Follow up", "Step 3: Connection request", "Step 4: Call"].map((s, i) => <div key={s} className={`mb-2 rounded-lg px-3 py-2 text-[12.5px] ${i === 0 ? "bg-brand-100 font-medium text-brand-700" : "text-muted"}`}>{s}</div>)}</div>
        <div className="p-5 text-[13.5px] leading-relaxed">
          <div className="mb-3 flex items-center gap-2 rounded-lg border border-dashed border-brand/50 bg-brand-50 px-3 py-2 text-[12px] text-brand-700"><Sparkles size={13} />Smart AI command: one line on their relevant work</div>
          <p>Hi <Tok>First Name</Tok>,</p>
          <p className="mt-2">I came across your profile while searching for an experienced data analyst, and found that your experience as a <Tok>Current Job Title</Tok> at <Tok>Current Company</Tok> would be a perfect fit.</p>
          <p className="mt-2 rounded bg-tint px-2 py-1 text-muted">✨ Concise sentence of the candidate’s relevant work experience</p>
          <p className="mt-2">Could we set up a time to chat for a few minutes?</p><p className="mt-2">Best,<br />Vicky</p>
        </div>
      </div>
    </Frame>
  );
}
const Tok = ({ children }: { children: React.ReactNode }) => <span className="rounded bg-brand-100 px-1.5 py-0.5 text-[12px] font-medium text-brand-700">{children}</span>;

export function ContactMock() {
  return (
    <Frame title="Finding contact details">
      <div className="p-5">
        <div className="mb-4 flex items-center gap-3"><Avatar name="Dean Wiegand" size={44} /><div><div className="text-[14px] font-medium">Dean Wiegand</div><div className="text-[12.5px] text-muted">Senior Software Engineer · Acme</div></div></div>
        <div className="space-y-2">
          {["Provider 1", "Provider 2", "Provider 3", "Provider 4", "Provider 5"].map((p, i) => (
            <div key={p} className="flex items-center justify-between rounded-lg border border-line px-3 py-2 text-[12.5px]"><span className="text-muted">Contact data {p}</span>{i < 4 ? <Check size={14} className="text-emerald-500" /> : <Loader2 size={14} className="animate-spin text-brand" />}</div>
          ))}
        </div>
        <div className="mt-4 grid gap-2 text-[12.5px]"><div className="flex items-center gap-2"><Mail size={14} className="text-brand" />d.wiegand@acme.example <Pill>verified</Pill></div><div className="flex items-center gap-2"><Phone size={14} className="text-brand" />+1 415 555 0142</div><div className="flex items-center gap-2"><Linkedin size={14} className="text-brand" />linkedin.com/in/dean-w</div></div>
      </div>
    </Frame>
  );
}

export function AnalyticsMock() {
  const kp = [["Open rate", "55%", "+9.0%"], ["Click rate", "30%", "+15.7%"], ["Reply rate", "16%", "+7.8%"], ["Interest rate", "10%", "+1.0%"]];
  const funnel = [100, 72, 41, 18, 10];
  return (
    <Frame title="Sequence analytics">
      <div className="p-5">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{kp.map(([l, v, d]) => <div key={l} className="rounded-xl border border-line p-3"><div className="text-[11.5px] text-muted">{l}</div><div className="font-display text-2xl font-semibold">{v}</div><div className="text-[11px] text-emerald-600">{d} vs last</div></div>)}</div>
        <div className="mt-4 rounded-xl border border-line p-4"><div className="mb-3 text-[12.5px] font-medium">Sequence conversion funnel</div>
          <div className="space-y-1.5">{funnel.map((w, i) => <div key={i} className="mx-auto h-6 rounded-md bg-gradient-to-r from-brand to-[#a98af0]" style={{ width: `${w}%`, opacity: 1 - i * 0.12 }} />)}</div></div>
      </div>
    </Frame>
  );
}

export function AgentsMock({ tall = false }: { tall?: boolean }) {
  const ag = [["Data analyst agent", "Running 24/7 in background", "run"], ["Software engineer agent", "35 profiles ready for review", "ready"], ["Project manager agent", "What do you think about this profile?", "ask"]];
  return (
    <Frame title="Agents">
      <div className={`grid gap-4 p-5 ${tall ? "" : "md:grid-cols-[1fr_1.1fr]"}`}>
        <div className="space-y-2.5">
          {ag.map(([n, s, k]) => (
            <div key={n} className="flex items-center gap-3 rounded-xl border border-line p-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-100 text-brand"><Bot size={18} /></span>
              <div className="min-w-0 flex-1"><div className="text-[13.5px] font-medium">{n}</div><div className="truncate text-[12px] text-muted">{s}</div></div>
              {k === "run" ? <span className="dots text-brand"><span>●</span><span>●</span><span>●</span></span> : <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">{k === "ready" ? "Review" : "Asking"}</span>}
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-line p-4"><div className="mb-3 flex items-center justify-between text-[12.5px] font-medium"><span>Profiles ready for review (35)</span><Users size={14} className="text-muted" /></div>
          {people.slice(0, 3).map((p) => <div key={p.n} className="mb-2 flex items-center gap-2.5"><Avatar name={p.n} size={30} /><div className="flex-1 text-[12.5px]">{p.n}<span className="block text-[11.5px] text-muted">{p.r}</span></div><span className="rounded-md border border-line px-2 py-1 text-[11px]">Shortlist</span></div>)}
        </div>
      </div>
    </Frame>
  );
}
export const SendIcon = Send; export const FilterIcon = SlidersHorizontal;
