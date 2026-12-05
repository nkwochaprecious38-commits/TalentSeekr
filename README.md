# TalentSeekr — Discover Top Talent

AI recruiting platform: plain-language candidate search, ranked results with reasons, shortlists/projects, multi-channel outreach sequences, always-on sourcing agents, credit/usage metering and plan billing. Built with **Next.js 16 · React 19 · TypeScript · Tailwind · Supabase**.

The public site follows the structure of the reference audit (home, search, outreach, agents, pricing + comparison table, customers + case studies, integrations, partners, careers, blog, demo, referral, legal) with original copy and the TalentSeekr brand.

## Quick start
```bash
npm install
cp .env.example .env.local    # fill in values
npm run dev                   # http://localhost:3000
npm run test:auth             # live sign-up / sign-in smoke test against your Supabase project
```

## Supabase setup (required once)
Run `supabase/migrations/001_ts_schema.sql`, then `supabase/seed.sql` in the Supabase **SQL Editor**. Every object is prefixed `ts_` / `ts-` so it can't collide with other apps sharing the project. This creates all tables, the table grants, **Row Level Security**, the signup→profile trigger, the credit-metered `ts_reveal_contact()` function, a private `ts-uploads` storage bucket, and 96 *fictional* sample candidates (seed). Until it's run, auth and search work but saving data is disabled and the app shows a setup banner.

## Environment variables (see `.env.example`)
| Var | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Browser-safe Supabase config |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server only.** Needed for the Selar webhook and admin activation |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | Optional. Enables Gemini for brief parsing and outreach writing; otherwise deterministic parser/templates are used |
| `NEXT_PUBLIC_SELAR_STARTER_URL` / `_GROWTH_URL` / `_BUSINESS_URL` | Selar checkout links ($47 / $57 / $97) |
| `SELAR_WEBHOOK_SECRET` | Shared secret on `POST /api/webhooks/selar?token=…` |
| `ADMIN_EMAILS` | Comma-separated emails allowed to use `/app/admin` |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL (also used for auth redirects) |

Deploy on **Vercel**: import the repo, add the variables above, deploy. In Supabase → Auth → URL Configuration add your Vercel URL and `https://<domain>/auth/callback` as redirect URLs.

## What is real vs. limited
**Working (verified by automated browser test against the live Supabase project):** sign-up, sign-in, sign-out, wrong-password and duplicate-email handling, protected `/app` routes with `?next=` return, signed-in redirect away from `/login`, plan-aware search with ranked results/insights.

**Working but needs the SQL migration applied to exercise:** projects & shortlists, CSV export (plan-gated, credit-metered), contact reveal credits, outreach sequences & queueing, agents (run → review queue → notifications), usage meters, file uploads (private bucket), profile updates.

**Limitations — please read**
- **Candidate data is a sample.** There is no 800M-profile dataset. Search runs against the `candidates` table (96 fictional profiles). Real coverage requires licensing a data provider and importing/syncing it into that table.
- **No Gemini key was supplied.** Without `GEMINI_API_KEY`, search uses a deterministic vocabulary parser and outreach uses templates (the UI labels which was used). Ranking itself is always deterministic.
- **Email delivery isn't wired.** Sequences are composed, saved and queued per recipient; actually sending requires connecting a mail provider (Gmail/Outlook/SMTP). Open/reply analytics read from `sequence_sends`, which nothing populates yet.
- **ATS/CRM integrations** are marketing pages + CSV export; no live connectors.
- **Payments:** a redirect never unlocks a plan. Plans activate via the token-protected Selar webhook or an admin at `/app/admin`. The webhook's payload parsing (email, plan from `47plan/57plan/97plan` or amount) is a best-effort guess — **verify against a real Selar test purchase** and adjust `src/lib/billing.ts`. Plan↔link mapping (47→Starter, 57→Growth, 97→Business) is an assumption; change it in `src/lib/content.ts`.
- **Password recovery:** the UI and `/auth/callback` → `/reset-password` flow are implemented, but email delivery wasn't verified (Supabase rejects `example.com` test addresses). Test with a real inbox.
- **Reference fidelity:** the reference host's image/font CDN was not reachable from the build sandbox, so layout/colours/typography were matched from its extracted text, structure and CSS tokens (warm neutral palette, mono section labels, mock product UIs) rather than pixel-diffed screenshots. Proprietary fonts are substituted (Plus Jakarta Sans / Inter / DM Mono). Do a side-by-side visual pass before launch.
- Legal pages are templates and need counsel review. Customer stories and logos are fictional placeholders.
