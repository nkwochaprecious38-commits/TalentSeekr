/** Reads Supabase public config and fails with a readable message if a value was pasted incorrectly. */
export function supabaseEnv() {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").trim();
  const key = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "").trim();
  if (!url || !key) throw new Error("Supabase isn't configured: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your hosting environment variables, then redeploy.");
  if (/[^\x21-\x7E]/.test(key)) throw new Error("NEXT_PUBLIC_SUPABASE_ANON_KEY contains invalid characters (a space, line break, quote or '…'). Re-copy the anon key from Supabase → Project Settings → API, paste it with no quotes, and redeploy.");
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)) throw new Error("NEXT_PUBLIC_SUPABASE_URL should look like https://xxxx.supabase.co with no trailing slash or path.");
  return { url, key };
}
