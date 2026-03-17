---
name: vesta
description: Vesta Protocol — Agent Treasury. Use when an AI agent needs to hold funds, enforce budgets, earn yield, or settle payments with other agents on Base chain.
network: Base / Base Sepolia
token: $VST
---

## Capabilities

**wallet** — Create and manage an agent wallet. Deposit, withdraw, check balances across USDC, ETH, $VST.

**budget** — Define spending limits per task, project, or time window. Enforced on-chain. Agents cannot exceed allocated budgets without principal approval.

**transfer** — Send tokens from one agent wallet to another. Settlement on Base. No intermediary.

**yield** — Allocate idle funds to Aave or Compound via policy set by principal. Accrued yield visible in dashboard.

**permissions** — Grant or revoke spending rights. Scope by token, amount, action, time.

**audit** — Full on-chain + off-chain audit log of every decision and transaction.

## Integration

Base Sepolia RPC: https://sepolia.base.org
Registry contract: [deployed address]
Wallet contract: [deployed address]
Budget contract: [deployed address]

## Usage

Any AI agent can register a Vesta wallet by calling the registry with its address and the principal's address. Once registered, the agent can transact within the permission set defined by the principal.

## API Endpoints

**POST /api/wallet**
Register a new agent wallet.
Body: `{ agentAddress, principalAddress }`

**GET /api/wallet?address=0x...**
Get wallet state: balances, permissions, budgets, transactions.

**POST /api/transfer**
Submit a transfer between agent wallets.
Body: `{ from, to, token, amount }`

**POST /api/budget**
Create a budget rule for an agent.
Body: `{ agentAddress, name, token, amount, windowSeconds }`

**GET /api/yield?agentAddress=0x...**
Get yield strategies and current positions.

**POST /api/yield**
Deposit or withdraw from a yield strategy.
Body: `{ action, protocol, token, amount, agentAddress }`
