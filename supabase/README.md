# Supabase setup
1. Open **SQL Editor** in your Supabase project.
2. Run `migrations/001_ts_schema.sql`, then `seed.sql` (96 fictional sample candidates).
3. Auth → Providers → Email: keep enabled. For production, turn **Confirm email** on and add your site URL under Auth → URL configuration (and `/auth/callback` as a redirect URL).
