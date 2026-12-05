import { AlertTriangle } from "lucide-react";
export const SetupBanner = () => (
  <div className="mb-6 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-[14px] text-amber-900"><AlertTriangle className="mt-0.5 shrink-0" size={18} />
    <div><b>Database setup needed.</b> Your Supabase project doesn’t have the TalentSeekr tables yet, so saving data is disabled. Open the Supabase SQL Editor and run <code className="rounded bg-amber-100 px-1">supabase/migrations/001_ts_schema.sql</code> then <code className="rounded bg-amber-100 px-1">supabase/seed.sql</code>. Search still works against bundled sample profiles.</div></div>
);
export const PageHead = ({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><h1 className="font-display text-[30px] font-semibold tracking-tight">{title}</h1>{sub && <p className="mt-1 text-[15px] text-muted">{sub}</p>}</div>{action}</div>
);
export const Meter = ({ label, used, limit }: { label: string; used: number; limit: number }) => {
  const unlimited = limit >= 9999; const pct = unlimited ? 8 : Math.min(100, (used / Math.max(limit, 1)) * 100);
  return (<div><div className="mb-1.5 flex justify-between text-[13px]"><span className="text-muted">{label}</span><span className="font-medium">{used.toLocaleString()} / {unlimited ? "∞" : limit.toLocaleString()}</span></div>
    <div className="h-2 rounded-full bg-tint"><div className={`h-2 rounded-full ${pct > 90 ? "bg-rose-500" : "bg-brand"}`} style={{ width: `${pct}%` }} /></div></div>);
};
export const Empty = ({ title, body, action }: { title: string; body: string; action?: React.ReactNode }) => (
  <div className="card grid place-items-center px-6 py-14 text-center"><h3 className="font-display text-[20px] font-semibold">{title}</h3><p className="mt-2 max-w-[420px] text-[14.5px] text-muted">{body}</p>{action && <div className="mt-5">{action}</div>}</div>
);
