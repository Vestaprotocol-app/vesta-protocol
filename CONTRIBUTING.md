# Contributing to Vesta Protocol

Thank you for your interest in contributing!

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/vesta-protocol.git`
3. Install dependencies: `npm install`
4. Copy env template: `cp .env.example .env.local`
5. Fill in your `.env.local` values (see README)
6. Start dev server: `npm run dev`

## Project Structure

```
app/                    Next.js App Router pages & API routes
  app/                  Dashboard pages (wallet, transfer, budget, yield, audit, permissions)
  api/                  REST API routes → Supabase
components/             Reusable UI components
  ui/                   Primitive components (Button, Card, Badge, ...)
  dashboard/            Dashboard-specific panels
  nav/                  Navigation
contracts/              Solidity smart contracts (Hardhat)
hooks/                  Custom wagmi/React hooks
lib/                    Supabase client, wagmi config, utilities
scripts/                Hardhat deploy & verify scripts
supabase/migrations/    SQL migration files
types/                  Shared TypeScript types
```

## Branches

| Branch | Purpose |
|--------|---------|
| `main` | Production-ready code |
| `dev`  | Active development |
| `feat/*` | New features |
| `fix/*`  | Bug fixes |

## Pull Request Guidelines

- Branch from `dev`, not `main`
- Keep PRs focused — one feature / fix per PR
- Write meaningful commit messages
- Run `npm run lint` and fix all issues before submitting
- For smart contract changes, include test coverage in `test/`
- Update relevant docs / README if needed

## Smart Contract Changes

1. Edit contracts in `contracts/`
2. Compile: `npm run compile`
3. Test: `npm run test:contracts`
4. Deploy to testnet: `npm run deploy:testnet`
5. Verify: `npm run verify:testnet`

## Code Style

- TypeScript strict mode — no `any` unless absolutely necessary
- Tailwind only for styling — no CSS modules or inline styles
- `use client` only on components that need browser APIs
- API routes must return `{ error: string }` on failure with proper status codes

## Reporting Issues

Please use GitHub Issues with:
- Clear title
- Steps to reproduce
- Expected vs actual behavior
- Environment (OS, Node version, browser)

## Security

Do **not** open public issues for security vulnerabilities.  
Email: security@vesta.fi
