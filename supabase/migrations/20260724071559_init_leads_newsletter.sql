-- ObliqAI Recruiter replica — persistent storage for the two marketing forms.
--
-- Both tables have Row Level Security enabled with NO policies, so they are
-- deny-by-default: unreachable from the browser (anon/authenticated keys).
-- All writes happen server-side in the Next.js route handlers using the
-- service-role key, which bypasses RLS. See src/lib/server/repository.ts.

-- Demo / "Get a Demo" lead submissions ------------------------------------
create table if not exists public.leads (
  id            uuid primary key default gen_random_uuid(),
  first_name    text not null,
  last_name     text not null,
  work_email    text not null,
  company       text not null,
  hiring_volume text not null,
  message       text not null default '',
  created_at    timestamptz not null default now()
);

create index if not exists leads_created_at_idx
  on public.leads (created_at desc);

alter table public.leads enable row level security;

-- Newsletter subscribers --------------------------------------------------
create table if not exists public.newsletter_subscribers (
  id         uuid primary key default gen_random_uuid(),
  email      text not null unique,
  created_at timestamptz not null default now()
);

create index if not exists newsletter_subscribers_created_at_idx
  on public.newsletter_subscribers (created_at desc);

alter table public.newsletter_subscribers enable row level security;
