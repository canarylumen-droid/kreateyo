-- Kreateyo lead store (Neon PostgreSQL)
-- Run this once in the Neon SQL editor before deploying the Vercel function.

create table if not exists leads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  source text not null default 'website',
  name text,
  email text not null,
  company text,
  revenue text,
  plan text,
  timeline text,
  message text,
  page text,
  status text not null default 'new',
  metadata jsonb not null default '{}'::jsonb
);

create index if not exists leads_created_at_idx on leads (created_at desc);
create index if not exists leads_email_idx on leads (lower(email));

-- Optional: keep a clean view for spreadsheet exports.
create or replace view leads_export as
select
  id,
  created_at,
  source,
  name,
  email,
  company,
  revenue,
  plan,
  timeline,
  message,
  page,
  status,
  metadata
from leads
order by created_at desc;
