import "server-only";

import { getSupabaseAdmin } from "@/lib/server/supabase";
import type { LeadRecord, NewsletterRecord } from "@/lib/types";
import type { DemoRequestInput, NewsletterInput } from "@/lib/validators";

// Shapes of the Postgres rows (snake_case), mapped to the camelCase records the
// rest of the app consumes.
type LeadRow = {
  id: string;
  first_name: string;
  last_name: string;
  work_email: string;
  company: string;
  hiring_volume: string;
  message: string;
  created_at: string;
};

type NewsletterRow = {
  id: string;
  email: string;
  created_at: string;
};

const UNIQUE_VIOLATION = "23505";

function toLeadRecord(row: LeadRow): LeadRecord {
  return {
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    workEmail: row.work_email,
    company: row.company,
    hiringVolume: row.hiring_volume,
    message: row.message,
    createdAt: row.created_at
  };
}

function toNewsletterRecord(row: NewsletterRow): NewsletterRecord {
  return {
    id: row.id,
    email: row.email,
    createdAt: row.created_at
  };
}

/**
 * Persist a demo-request lead to Supabase (Postgres). There is no fallback:
 * if Supabase is not configured, `getSupabaseAdmin()` throws and the route
 * handler returns a 500 — the app only ever stores real data.
 */
export async function createLead(input: DemoRequestInput): Promise<LeadRecord> {
  const { data, error } = await getSupabaseAdmin()
    .from("leads")
    .insert({
      first_name: input.firstName,
      last_name: input.lastName,
      work_email: input.workEmail,
      company: input.company,
      hiring_volume: input.hiringVolume,
      message: input.message
    })
    .select()
    .single<LeadRow>();

  if (error || !data) {
    throw new Error(error?.message ?? "Failed to store the demo request.");
  }

  return toLeadRecord(data);
}

/**
 * Persist a newsletter subscriber to Supabase. Duplicate emails are treated as
 * an idempotent success (the existing row is returned) rather than an error.
 */
export async function createNewsletterSubscriber(
  input: NewsletterInput
): Promise<NewsletterRecord> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("newsletter_subscribers")
    .insert({ email: input.email })
    .select()
    .single<NewsletterRow>();

  if (error) {
    if (error.code === UNIQUE_VIOLATION) {
      const existing = await supabase
        .from("newsletter_subscribers")
        .select()
        .eq("email", input.email)
        .single<NewsletterRow>();

      if (existing.error || !existing.data) {
        throw new Error(existing.error?.message ?? "Failed to look up subscriber.");
      }

      return toNewsletterRecord(existing.data);
    }

    throw new Error(error.message);
  }

  if (!data) {
    throw new Error("Failed to store the newsletter subscription.");
  }

  return toNewsletterRecord(data);
}
