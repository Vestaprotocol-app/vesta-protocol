-- ============================================================
-- Vesta Protocol — Demo Seed Data
-- Optional: run this to populate demo data for development
-- ============================================================

-- Demo agent wallet
insert into agent_wallets (agent_address, principal_address, contract_address)
values (
  '0xagent0000000000000000000000000000000001',
  '0x91bc0000000000000000000000000000000a44f',
  null
) on conflict (agent_address) do nothing;

-- Demo permissions
insert into permissions (agent_address, action, value, status) values
  ('0xagent0000000000000000000000000000000001', 'TRANSFER', '500',  'limit'),
  ('0xagent0000000000000000000000000000000001', 'WITHDRAW', '200',  'limit'),
  ('0xagent0000000000000000000000000000000001', 'YIELD',    '0',    'allow'),
  ('0xagent0000000000000000000000000000000001', 'EXTERNAL', '0',    'deny')
on conflict (agent_address, action) do nothing;

-- Demo budgets
insert into budgets (agent_address, name, token, amount, used, window_seconds, reset_at) values
  ('0xagent0000000000000000000000000000000001', 'Task Budget',  'USDC', 500,  320,   86400,   now() + interval '12 hours'),
  ('0xagent0000000000000000000000000000000001', 'Gas Reserve',  'ETH',  0.05, 0.018, 604800,  now() + interval '5 days'),
  ('0xagent0000000000000000000000000000000001', 'Ops Monthly',  'USDC', 2000, 1250,  2592000, now() + interval '18 days')
;

-- Demo audit log
insert into audit_log (agent_address, action, amount, token, rule_triggered, outcome) values
  ('0xagent0000000000000000000000000000000001', 'Transfer to 0x91bc...a44f',  120,   'USDC', 'TRANSFER / allow',  'executed'),
  ('0xagent0000000000000000000000000000000001', 'Yield accrual — Aave',        0.004, 'USDC', 'YIELD / allow',     'executed'),
  ('0xagent0000000000000000000000000000000001', 'Deposit from principal',      500,   'USDC', null,                'executed'),
  ('0xagent0000000000000000000000000000000001', 'Withdrawal request',          200,   'USDC', 'WITHDRAW / limit',  'blocked'),
  ('0xagent0000000000000000000000000000000001', 'Transfer to 0xabc1...2345',   50,    'USDC', 'TRANSFER / allow',  'executed'),
  ('0xagent0000000000000000000000000000000001', 'External call attempt',       null,  null,   'EXTERNAL / deny',   'blocked'),
  ('0xagent0000000000000000000000000000000001', 'Budget reset — Task Budget',  null,  null,   null,                'executed'),
  ('0xagent0000000000000000000000000000000001', 'Deposit to Compound',         0.05,  'ETH',  'YIELD / allow',     'executed')
;

-- Demo yield positions
insert into yield_positions (agent_address, protocol, token, deposited, accrued, apy) values
  ('0xagent0000000000000000000000000000000001', 'Aave',     'USDC', 1000, 4.12,  0.0412),
  ('0xagent0000000000000000000000000000000001', 'Compound', 'ETH',  0.5,  0.002, 0.038)
on conflict (agent_address, protocol, token) do nothing;

-- Demo transactions
insert into transactions (agent_address, type, token, amount, counterparty) values
  ('0xagent0000000000000000000000000000000001', 'transfer',   'USDC', 120,   '0x91bc...a44f'),
  ('0xagent0000000000000000000000000000000001', 'yield',      'USDC', 4.12,  'Aave'),
  ('0xagent0000000000000000000000000000000001', 'deposit',    'USDC', 500,   '0x91bc...a44f'),
  ('0xagent0000000000000000000000000000000001', 'deposit',    'ETH',  0.05,  '0x91bc...a44f'),
  ('0xagent0000000000000000000000000000000001', 'withdrawal', 'USDC', 50,    '0xabc1...2345')
;
