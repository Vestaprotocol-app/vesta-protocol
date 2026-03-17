-- ============================================================
-- Vesta Protocol — Initial Schema
-- Run this against your Supabase project via:
--   supabase db push   OR   paste into SQL Editor
-- ============================================================

-- ─── Extensions ─────────────────────────────────────────────
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- ─── agent_wallets ──────────────────────────────────────────
create table if not exists agent_wallets (
  id                uuid        primary key default uuid_generate_v4(),
  agent_address     text        not null unique,
  principal_address text        not null,
  contract_address  text,
  created_at        timestamptz not null default now()
);

create index if not exists agent_wallets_principal_idx
  on agent_wallets (principal_address);

-- ─── transactions ───────────────────────────────────────────
create table if not exists transactions (
  id             uuid        primary key default uuid_generate_v4(),
  agent_address  text        not null references agent_wallets(agent_address) on delete cascade,
  tx_hash        text,
  type           text        not null check (type in ('deposit','withdrawal','transfer','yield')),
  token          text        not null,
  amount         numeric     not null,
  counterparty   text,
  created_at     timestamptz not null default now()
);

create index if not exists transactions_agent_idx on transactions (agent_address);
create index if not exists transactions_created_idx on transactions (created_at desc);

-- ─── budgets ────────────────────────────────────────────────
create table if not exists budgets (
  id              uuid        primary key default uuid_generate_v4(),
  agent_address   text        not null references agent_wallets(agent_address) on delete cascade,
  name            text        not null,
  token           text        not null,
  amount          numeric     not null,
  used            numeric     not null default 0,
  window_seconds  integer     not null,
  reset_at        timestamptz not null,
  created_at      timestamptz not null default now()
);

create index if not exists budgets_agent_idx on budgets (agent_address);

-- ─── permissions ────────────────────────────────────────────
create table if not exists permissions (
  id            uuid        primary key default uuid_generate_v4(),
  agent_address text        not null references agent_wallets(agent_address) on delete cascade,
  action        text        not null,
  value         text        not null default '0',
  status        text        not null check (status in ('allow','limit','deny')),
  created_at    timestamptz not null default now(),
  unique (agent_address, action)
);

create index if not exists permissions_agent_idx on permissions (agent_address);

-- ─── audit_log ──────────────────────────────────────────────
create table if not exists audit_log (
  id              uuid        primary key default uuid_generate_v4(),
  agent_address   text        not null,
  action          text        not null,
  amount          numeric,
  token           text,
  rule_triggered  text,
  outcome         text        not null check (outcome in ('executed','blocked','pending')),
  tx_hash         text,
  created_at      timestamptz not null default now()
);

create index if not exists audit_log_agent_idx   on audit_log (agent_address);
create index if not exists audit_log_created_idx on audit_log (created_at desc);

-- ─── yield_positions ────────────────────────────────────────
create table if not exists yield_positions (
  id            uuid        primary key default uuid_generate_v4(),
  agent_address text        not null references agent_wallets(agent_address) on delete cascade,
  protocol      text        not null,
  token         text        not null,
  deposited     numeric     not null default 0,
  accrued       numeric     not null default 0,
  apy           numeric     not null default 0,
  updated_at    timestamptz not null default now(),
  unique (agent_address, protocol, token)
);

create index if not exists yield_agent_idx on yield_positions (agent_address);

-- ─── Row Level Security ─────────────────────────────────────
alter table agent_wallets    enable row level security;
alter table transactions      enable row level security;
alter table budgets           enable row level security;
alter table permissions       enable row level security;
alter table audit_log         enable row level security;
alter table yield_positions   enable row level security;

-- Allow service role full access (used by server-side API routes)
create policy "service_full_access_agent_wallets"
  on agent_wallets for all using (true) with check (true);

create policy "service_full_access_transactions"
  on transactions for all using (true) with check (true);

create policy "service_full_access_budgets"
  on budgets for all using (true) with check (true);

create policy "service_full_access_permissions"
  on permissions for all using (true) with check (true);

create policy "service_full_access_audit_log"
  on audit_log for all using (true) with check (true);

create policy "service_full_access_yield_positions"
  on yield_positions for all using (true) with check (true);
