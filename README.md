# Vesta Protocol

**The treasury layer for autonomous agents. Built on Base.**

Hold funds · Enforce budgets · Earn yield · Settle payments between agents on-chain.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Built on Base](https://img.shields.io/badge/Built%20on-Base-0052FF)](https://base.org)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org)

---

## Overview

Vesta Protocol gives autonomous AI agents a programmable treasury with:

- **Agent Wallet** — per-agent smart contract wallet on Base
- **Permission Layer** — principal-defined allow/limit/deny rules enforced on-chain
- **Budget System** — rolling time-window spending limits per action type
- **Yield Engine** — automatic deployment to Aave / Compound
- **Audit Log** — every action recorded with rule evaluation result
- **Multi-agent Transfers** — settle payments between registered agent wallets

## Tech Stack

| Layer | Stack |
|-------|-------|
| Frontend | Next.js 14 (App Router), React 18, TypeScript |
| Styling | Tailwind CSS, Framer Motion |
| Web3 | wagmi v2, viem, RainbowKit |
| Database | Supabase (PostgreSQL) |
| Smart Contracts | Solidity 0.8.24, Hardhat, OpenZeppelin |
| Chain | Base / Base Sepolia |

## Quick Start

### 1. Prerequisites

- Node.js ≥ 18
- npm ≥ 9
- A [Supabase](https://supabase.com) project
- A [WalletConnect](https://cloud.walletconnect.com) project ID

### 2. Install

```bash
git clone https://github.com/Vestaprotocol-app/vesta-protocol.git
cd vesta-protocol
npm install
```

### 3. Environment Variables

```bash
cp .env.example .env.local
```

Fill in `.env.local`:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_KEY=your-service-role-key

# WalletConnect (https://cloud.walletconnect.com)
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your-project-id

# RPC
NEXT_PUBLIC_BASE_RPC_URL=https://mainnet.base.org
NEXT_PUBLIC_BASE_SEPOLIA_RPC_URL=https://sepolia.base.org

# Contract addresses (fill after deploying)
NEXT_PUBLIC_REGISTRY_ADDRESS=
NEXT_PUBLIC_BUDGET_ADDRESS=

# Smart contract deployment
DEPLOYER_PRIVATE_KEY=your-deployer-private-key
BASESCAN_API_KEY=your-basescan-api-key
```

### 4. Database Setup

Run the SQL migrations in your Supabase project:

```bash
# Option A: Supabase CLI
supabase db push

# Option B: Paste manually
# Go to Supabase Dashboard → SQL Editor
# Run supabase/migrations/001_initial_schema.sql
# Optionally run supabase/migrations/002_seed_demo.sql for demo data
```

### 5. Deploy Smart Contracts

```bash
# Compile
npm run compile

# Deploy to Base Sepolia testnet
npm run deploy:testnet

# The script prints contract addresses — copy them to .env.local
# NEXT_PUBLIC_REGISTRY_ADDRESS=0x...
# NEXT_PUBLIC_BUDGET_ADDRESS=0x...
```

### 6. Run Locally

```bash
npm run dev
# Open http://localhost:3000
```

---

## Smart Contracts

| Contract | Description |
|----------|-------------|
| `VestaWallet` | Per-agent smart contract wallet. Holds funds, enforces permissions |
| `VestaBudget` | Rolling time-window budget enforcement |
| `VestaRegistry` | Global registry mapping agent addresses → wallet contracts |

### Deploy to Mainnet

```bash
npm run deploy:mainnet
npm run verify:mainnet
```

---

## API Routes

All routes are Next.js App Router handlers in `app/api/`.

| Route | Methods | Description |
|-------|---------|-------------|
| `/api/wallet` | `GET`, `POST` | Agent wallet registration |
| `/api/transfer` | `POST` | Record transfers |
| `/api/budget` | `GET`, `POST` | Budget CRUD |
| `/api/yield` | `GET`, `POST` | Yield position tracking |
| `/api/permissions` | `GET`, `POST`, `DELETE` | Permission rules |
| `/api/audit` | `GET`, `POST` | Audit log |
| `/api/transactions` | `GET`, `POST` | Transaction history |

All routes require `agentAddress` as query param (GET) or body field (POST/DELETE).

---

## Project Structure

```
app/
  app/               Dashboard pages
    page.tsx         Overview
    wallet/          Token balances
    transfer/        Send funds
    budget/          Budget management
    yield/           Yield positions
    audit/           Audit log
    permissions/     Permission rules
  api/               REST API routes
  page.tsx           Landing page
  layout.tsx         Root layout + metadata
  providers.tsx      wagmi + RainbowKit providers

components/
  ui/                Button, Card, Badge, Stat, StatusDot
  dashboard/         BalanceCard, BudgetBar, TxList, YieldPanel, PermissionPanel
  nav/               Navbar
  mark/              VMark logo

contracts/           Solidity smart contracts
hooks/               wagmi hooks (useAgentWallet, useBudget, useTransfers, useYield)
lib/                 supabase.ts, wagmi.ts, contracts.ts, utils.ts
scripts/             deploy.ts, verify.ts
supabase/migrations/ 001_initial_schema.sql, 002_seed_demo.sql
types/               index.ts
```

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

[MIT](LICENSE) — © 2025 Vesta Protocol
