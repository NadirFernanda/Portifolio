-- Run in the Supabase SQL Editor before enabling testimonials on the site.
create extension if not exists pgcrypto;

create table if not exists public.portfolio_testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) between 3 and 254),
  role text check (role is null or char_length(role) <= 100),
  company text check (company is null or char_length(company) <= 100),
  message text not null check (char_length(message) between 20 and 1200),
  consent boolean not null check (consent = true),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  ip_hash char(64) not null,
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create index if not exists portfolio_testimonials_public_idx
  on public.portfolio_testimonials (status, reviewed_at desc);
create index if not exists portfolio_testimonials_limit_idx
  on public.portfolio_testimonials (ip_hash, created_at desc);

create table if not exists public.portfolio_admin_attempts (
  id uuid primary key default gen_random_uuid(),
  ip_hash char(64) not null,
  created_at timestamptz not null default now()
);

create index if not exists portfolio_admin_attempts_limit_idx
  on public.portfolio_admin_attempts (ip_hash, created_at desc);

alter table public.portfolio_testimonials enable row level security;
alter table public.portfolio_admin_attempts enable row level security;

-- All reads and writes go through this site's server routes. The secret key
-- stays on the server; visitors never receive direct database credentials.
revoke all on table public.portfolio_testimonials from anon, authenticated;
revoke all on table public.portfolio_admin_attempts from anon, authenticated;
grant select, insert, update on table public.portfolio_testimonials to service_role;
grant select, insert on table public.portfolio_admin_attempts to service_role;
