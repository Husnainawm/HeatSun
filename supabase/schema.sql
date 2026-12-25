create table public.leads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  service text not null check (service in ('boiler','solar')),
  address text not null default '',
  name text not null,
  phone text not null,
  email text not null,
  postcode text not null,
  answers jsonb not null default '{}',
  installer text not null,
  consent_text text not null,
  source text,
  status text not null default 'new'
);
-- RLS on, no public policies: only the server key can read or write
alter table public.leads enable row level security;
grant select, insert, update on public.leads to service_role;
