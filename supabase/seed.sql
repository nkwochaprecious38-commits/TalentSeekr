-- Compact seed: 96 FICTIONAL sample candidates generated in SQL. Safe to re-run (fixed ids).
insert into public.ts_candidates (id, full_name, title, headline, company, city, country, location, seniority, years_experience, skills, industries, education, summary, linkedin_url, email, phone, signals, source)
select
  ('00000000-0000-4000-8000-' || lpad(g::text, 12, '0'))::uuid,
  f.fn || ' ' || f.ln,
  f.lvl || ' ' || f.role,
  f.lvl || ' ' || f.role || ' at ' || f.co,
  f.co, f.city, f.country,
  case when f.city = 'Remote' then 'Remote' else f.city || ', ' || f.country end,
  f.lvl, f.yrs,
  array[f.sk1, f.sk2, f.sk3, 'Communication'], array[f.ind],
  'BSc Information Systems',
  f.fn || ' ' || f.ln || ' is a ' || lower(f.lvl || ' ' || f.role) || ' with ' || f.yrs || ' years of experience in ' || lower(f.ind) || '. Strengths include ' || f.sk1 || ', ' || f.sk2 || ' and ' || f.sk3 || '. Currently at ' || f.co || '.',
  'https://example.com/in/candidate-' || g,
  'candidate' || g || '@example.com',
  '+1 555 01' || lpad((g % 90 + 10)::text, 2, '0'),
  jsonb_build_object('github', g % 2 = 0, 'publications', g % 5 = 0, 'speaker', g % 7 = 0, 'open_to_work', g % 3 = 0),
  'sample'
from generate_series(1, 96) g
cross join lateral (select
  (array['Amara','Chidi','Zainab','Kwame','Lerato','Tunde','Naledi','Femi','Aisha','Kofi','Thandi','Emeka'])[1 + g % 12] fn,
  (array['Okafor','Adeyemi','Mensah','Dlamini','Nkosi','Bello','Owusu','Mwangi','Okeke','Chen','Alvarez','Raman'])[1 + (g * 7) % 12] ln,
  (array['Junior','Mid','Senior','Staff','Lead','Principal'])[1 + g % 6] lvl,
  (array['Software Engineer','Backend Engineer','Frontend Engineer','Data Scientist','Product Manager','Sales Manager','Product Designer','DevOps Engineer'])[1 + g % 8] role,
  (array['Acme','Globex','Initech','Northwind','Lumora','Kestrel','Orbitly','Helix Labs'])[1 + (g * 3) % 8] co,
  (array['Lagos','Nairobi','Accra','Cape Town','San Francisco','Toronto','London','Remote'])[1 + g % 8] city,
  (array['Nigeria','Kenya','Ghana','South Africa','United States','Canada','United Kingdom','Global'])[1 + g % 8] country,
  (array['Python','Go','React','SQL','Figma','Kubernetes','Salesforce','Analytics'])[1 + g % 8] sk1,
  (array['AWS','TypeScript','PostgreSQL','Negotiation','Statistics','Terraform','Roadmapping','CSS'])[1 + (g * 5) % 8] sk2,
  (array['Docker','GraphQL','Redis','Leadership','User research','Kafka','SEO','dbt'])[1 + (g * 11) % 8] sk3,
  (array['Fintech','SaaS','Healthtech','E-commerce'])[1 + g % 4] ind,
  1 + (g % 6) * 2 + g % 3 yrs
) f
on conflict (id) do nothing;
