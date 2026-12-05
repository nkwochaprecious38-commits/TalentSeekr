-- Table privileges for signed-in users (RLS policies still restrict rows). Safe to re-run.
grant usage on schema public to anon, authenticated;

grant select on public.profiles to authenticated;
grant update (full_name, company) on public.profiles to authenticated;

grant select, insert, update, delete on public.projects, public.project_candidates, public.sequences,
  public.sequence_sends, public.agents, public.notifications to authenticated;

grant select, insert on public.usage_events to authenticated;
grant select on public.revealed_contacts, public.subscriptions to authenticated;

-- candidate email/phone stay hidden (column-level select was granted in 001)
grant select (id, full_name, title, headline, company, city, country, location, seniority, years_experience, skills, industries, education, summary, linkedin_url, signals, source, created_at) on public.candidates to authenticated;

-- public contact form
grant insert on public.contact_requests to anon, authenticated;

grant execute on function public.reveal_contact(uuid) to authenticated;
