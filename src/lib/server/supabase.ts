import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

/**
 * True only when both the project URL and the server-only service-role key are
 * present. The data-access layer uses this to decide between the real Supabase
 * database and the in-memory fallback store, so the app still builds, tests and
 * runs when no credentials are configured (CI, a fresh clone, etc.).
 */
export function isSupabaseConfigured(): boolean {
  return Boolean(supabaseUrl && serviceRoleKey);
}

let cached: SupabaseClient | null = null;

/**
 * Returns a memoized service-role Supabase client for server-side writes.
 *
 * The service-role key bypasses Row Level Security, so this client must NEVER be
 * imported into a Client Component — the `server-only` import above turns any
 * such attempt into a build error.
 */
export function getSupabaseAdmin(): SupabaseClient {
  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY."
    );
  }

  if (!cached) {
    cached = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false }
    });
  }

  return cached;
}
