-- TalentSeekr schema. Run in Supabase Dashboard → SQL Editor (or `supabase db push`).
create extension if not exists pgcrypto;
-- All objects are prefixed ts_ / ts- so they cannot collide with other apps in this Supabase project.

-- ───────────── profiles ─────────────
create table if not exists public.ts_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text,
  plan text not null default 'free' check (plan in ('free','starter','growth','business')),
  referral_code text unique default substr(md5(random()::text), 1, 8),
  created_at timestamptz not null default now()
);
create or replace function public.ts_handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.ts_profiles (id, email, full_name, company)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'company')
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists ts_on_auth_user_created on auth.users;
create trigger ts_on_auth_user_created after insert on auth.users for each row execute function public.ts_handle_new_user();

-- ───────────── candidates (shared catalogue, read-only for users) ─────────────
create table if not exists public.ts_candidates (
  id uuid primary key default gen_random_uuid(),
  full_name text not null, title text, headline text, company text, city text, country text, location text,
  seniority text, years_experience int, skills text[] default '{}', industries text[] default '{}', education text,
  summary text, linkedin_url text, email text, phone text, signals jsonb default '{}'::jsonb, source text default 'sample',
  created_at timestamptz not null default now()
);

-- ───────────── workspace data ─────────────
create table if not exists public.ts_projects (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, query text, filters jsonb, created_at timestamptz not null default now()
);
create table if not exists public.ts_project_candidates (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid not null references public.ts_projects(id) on delete cascade, candidate_id uuid not null references public.ts_candidates(id) on delete cascade,
  status text not null default 'shortlisted' check (status in ('shortlisted','agent_review','contacted','replied','rejected')),
  score int, notes text, created_at timestamptz not null default now(), unique (project_id, candidate_id)
);
create table if not exists public.ts_sequences (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references public.ts_projects(id) on delete set null, name text not null, steps jsonb not null default '[]'::jsonb,
  status text not null default 'draft' check (status in ('draft','active','paused')), created_at timestamptz not null default now()
);
create table if not exists public.ts_sequence_sends (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  sequence_id uuid not null references public.ts_sequences(id) on delete cascade, candidate_id uuid not null references public.ts_candidates(id) on delete cascade,
  step int not null default 1, status text not null default 'queued' check (status in ('queued','sent','opened','replied','bounced')),
  created_at timestamptz not null default now()
);
create table if not exists public.ts_agents (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, role_brief text not null, filters jsonb, autonomy text not null default 'shortlist_checkpoint' check (autonomy in ('hands_off','shortlist_checkpoint','sequence_checkpoint')),
  status text not null default 'active' check (status in ('active','paused')), project_id uuid references public.ts_projects(id) on delete set null,
  last_run_at timestamptz, last_found int default 0, created_at timestamptz not null default now()
);
create table if not exists public.ts_usage_events (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('search','contact_credit','export','compose','agent_run')), amount int not null default 1,
  meta jsonb, created_at timestamptz not null default now()
);
create index if not exists ts_usage_events_user_kind on public.ts_usage_events (user_id, kind, created_at);
create table if not exists public.ts_revealed_contacts (
  user_id uuid not null references auth.users(id) on delete cascade, candidate_id uuid not null references public.ts_candidates(id) on delete cascade,
  created_at timestamptz not null default now(), primary key (user_id, candidate_id)
);
create table if not exists public.ts_notifications (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  title text not null, body text, read boolean not null default false, created_at timestamptz not null default now()
);

-- ───────────── billing ─────────────
create table if not exists public.ts_subscriptions (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null check (plan in ('starter','growth','business')), status text not null default 'active' check (status in ('active','canceled','expired')),
  provider text not null default 'selar', provider_ref text, current_period_end timestamptz, created_at timestamptz not null default now()
);
create table if not exists public.ts_payment_events (
  id uuid primary key default gen_random_uuid(), provider text not null default 'selar', email text, plan text, payload jsonb,
  processed boolean not null default false, note text, created_at timestamptz not null default now()
);
create table if not exists public.ts_contact_requests (
  id uuid primary key default gen_random_uuid(), name text, email text not null, company text, size text, message text, created_at timestamptz not null default now()
);

-- ───────────── Row Level Security ─────────────
alter table public.ts_profiles enable row level security;
alter table public.ts_candidates enable row level security;
alter table public.ts_projects enable row level security;
alter table public.ts_project_candidates enable row level security;
alter table public.ts_sequences enable row level security;
alter table public.ts_sequence_sends enable row level security;
alter table public.ts_agents enable row level security;
alter table public.ts_usage_events enable row level security;
alter table public.ts_revealed_contacts enable row level security;
alter table public.ts_notifications enable row level security;
alter table public.ts_subscriptions enable row level security;
alter table public.ts_payment_events enable row level security;
alter table public.ts_contact_requests enable row level security;

-- profiles: read/update own row, but NOT the plan column (plans change only via verified payment / service role)
create policy "ts profiles read own" on public.ts_profiles for select using (auth.uid() = id);
create policy "ts profiles update own" on public.ts_profiles for update using (auth.uid() = id) with check (auth.uid() = id);
revoke update on public.ts_profiles from authenticated, anon;
grant update (full_name, company) on public.ts_profiles to authenticated;

-- candidates: any signed-in user can search; email/phone are hidden from direct selects (use /api reveal, which deducts credits)
create policy "ts candidates read" on public.ts_candidates for select to authenticated using (true);
revoke select on public.ts_candidates from authenticated, anon;
grant select (id, full_name, title, headline, company, city, country, location, seniority, years_experience, skills, industries, education, summary, linkedin_url, signals, source, created_at) on public.ts_candidates to authenticated;

-- owner-only tables
do $$ declare t text; begin
  foreach t in array array['ts_projects','ts_project_candidates','ts_sequences','ts_sequence_sends','ts_agents','ts_notifications'] loop
    execute format('create policy "ts %1$s owner all" on public.%1$s for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id)', t);
  end loop; end $$;
create policy "ts usage read own" on public.ts_usage_events for select to authenticated using (auth.uid() = user_id);
create policy "ts usage insert own" on public.ts_usage_events for insert to authenticated with check (auth.uid() = user_id);
create policy "ts revealed read own" on public.ts_revealed_contacts for select to authenticated using (auth.uid() = user_id);
create policy "ts subs read own" on public.ts_subscriptions for select to authenticated using (auth.uid() = user_id);
-- payment_events: no policies → only the service role can touch it
create policy "ts contact insert anyone" on public.ts_contact_requests for insert to anon, authenticated with check (true);

-- Uploaded files (CVs / lists) bucket
insert into storage.buckets (id, name, public) values ('ts-uploads', 'ts-uploads', false) on conflict (id) do nothing;
create policy "ts uploads own read" on storage.objects for select to authenticated using (bucket_id = 'ts-uploads' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "ts uploads own write" on storage.objects for insert to authenticated with check (bucket_id = 'ts-uploads' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "ts uploads own delete" on storage.objects for delete to authenticated using (bucket_id = 'ts-uploads' and (storage.foldername(name))[1] = auth.uid()::text);

-- ───────────── credit-metered contact reveal ─────────────
create or replace function public.ts_reveal_contact(p_candidate uuid)
returns table (email text, phone text, credits_used int, credits_limit int)
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); v_plan text; lim int; used int; already boolean;
begin
  if uid is null then raise exception 'not_authenticated'; end if;
  select plan into v_plan from public.ts_profiles where id = uid;
  lim := case coalesce(v_plan,'free') when 'free' then 5 when 'starter' then 500 when 'growth' then 1500 else 1000000 end;
  select exists(select 1 from public.ts_revealed_contacts r where r.user_id = uid and r.candidate_id = p_candidate) into already;
  select coalesce(sum(amount),0) into used from public.ts_usage_events u
    where u.user_id = uid and u.kind = 'contact_credit' and (v_plan <> 'free' and u.created_at >= date_trunc('month', now()) or v_plan = 'free');
  if not already then
    if used + 1 > lim then raise exception 'credit_limit'; end if;
    insert into public.ts_revealed_contacts (user_id, candidate_id) values (uid, p_candidate);
    insert into public.ts_usage_events (user_id, kind, amount, meta) values (uid, 'contact_credit', 1, jsonb_build_object('candidate', p_candidate));
    used := used + 1;
  end if;
  return query select c.email, c.phone, used, lim from public.ts_candidates c where c.id = p_candidate;
end $$;
revoke all on function public.ts_reveal_contact(uuid) from public, anon;
grant execute on function public.ts_reveal_contact(uuid) to authenticated;

-- ───────────── table privileges (RLS still restricts rows) ─────────────
grant usage on schema public to anon, authenticated;
grant select on public.ts_profiles to authenticated;
grant update (full_name, company) on public.ts_profiles to authenticated;

grant select, insert, update, delete on public.ts_projects, public.ts_project_candidates, public.ts_sequences,
  public.ts_sequence_sends, public.ts_agents, public.ts_notifications to authenticated;

grant select, insert on public.ts_usage_events to authenticated;
grant select on public.ts_revealed_contacts, public.ts_subscriptions to authenticated;

-- candidate email/phone stay hidden (column-level select was granted in 001)
grant select (id, full_name, title, headline, company, city, country, location, seniority, years_experience, skills, industries, education, summary, linkedin_url, signals, source, created_at) on public.ts_candidates to authenticated;

-- public contact form
grant insert on public.ts_contact_requests to anon, authenticated;

grant execute on function public.ts_reveal_contact(uuid) to authenticated;

-- ───────────── backfill profiles for accounts created before this schema existed ─────────────
insert into public.ts_profiles (id, email, full_name, company)
select u.id, u.email, u.raw_user_meta_data->>'full_name', u.raw_user_meta_data->>'company' from auth.users u
on conflict (id) do nothing;
