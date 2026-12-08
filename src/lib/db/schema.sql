-- PerpsAI storage schema (Supabase Postgres).
-- Run once in the SQL editor. The app degrades to an in-memory store
-- when SUPABASE_URL is not configured.

create table if not exists strategies (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  wallet text,
  market text not null,
  kind text not null,
  direction text not null,
  entry_gates jsonb not null,
  exit_rules jsonb not null,
  risk jsonb not null,
  status text not null default 'paper'
);

create index if not exists strategies_created_at_idx
  on strategies (created_at desc);

create table if not exists decisions (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  strategy_id uuid references strategies(id) on delete set null,
  market text not null,
  action text not null,
  size text not null,
  gate text not null
);

create index if not exists decisions_created_at_idx
  on decisions (created_at desc);

create table if not exists paper_positions (
  strategy_id uuid primary key references strategies(id) on delete cascade,
  direction text not null,
  entry_price numeric not null,
  size_usd numeric not null,
  opened_at timestamptz not null default now()
);

alter table strategies enable row level security;
alter table decisions enable row level security;
alter table paper_positions enable row level security;

-- Hackathon demo policy: anyone with the anon key can read and write.
-- Tighten before mainnet live trading.
drop policy if exists "strategies open" on strategies;
create policy "strategies open" on strategies
  for all using (true) with check (true);

drop policy if exists "decisions open" on decisions;
create policy "decisions open" on decisions
  for all using (true) with check (true);

drop policy if exists "paper positions open" on paper_positions;
create policy "paper positions open" on paper_positions
  for all using (true) with check (true);
