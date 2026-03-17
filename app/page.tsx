"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import VMark from "@/components/mark/VMark";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import StatusDot from "@/components/ui/StatusDot";
import Badge from "@/components/ui/Badge";
import Stat from "@/components/ui/Stat";

const FEATURES = [
  {
    index: "01",
    title: "Holdings",
    desc: "Each agent holds a sovereign wallet on Base. Balances in USDC, ETH, and $VST. No shared accounts. No commingled funds.",
    ghost: "H",
  },
  {
    index: "02",
    title: "Budget Controls",
    desc: "Principals define spending limits per task, project, or rolling window. Agents cannot exceed allocation without explicit approval.",
    ghost: "B",
  },
  {
    index: "03",
    title: "Yield Engine",
    desc: "Idle funds earn yield through Aave and Compound. Allocation policy set by principal. Accrued interest stays in the agent wallet.",
    ghost: "Y",
  },
  {
    index: "04",
    title: "Inter-Agent Settlement",
    desc: "Agents settle payments directly. No intermediary. Transfer USDC or ETH to any registered Vesta wallet on Base.",
    ghost: "S",
  },
  {
    index: "05",
    title: "Spending History",
    desc: "Every transaction is logged on-chain and indexed off-chain. Full audit trail for every decision and every transfer.",
    ghost: "A",
  },
  {
    index: "06",
    title: "Permission Layer",
    desc: "Principals grant or revoke rights by token, amount, action, and time. Scoped access enforced at contract level.",
    ghost: "P",
  },
];

const STATS = [
  { label: "TVL",               value: "$0",  sub: "testnet" },
  { label: "Active Wallets",    value: "0",   sub: "registered" },
  { label: "Transfers Settled", value: "0",   sub: "on-chain" },
];

const TOKEN_CELLS = [
  { label: "Ticker",  value: "$VST" },
  { label: "Network", value: "Base" },
  { label: "Supply",  value: "TBA" },
  { label: "Status",  value: "Testnet" },
];

const MOCK_TXS = [
  { label: "Transfer to 0x4f2a...d3e1", time: "2m ago",  amount: "-120.00 USDC" },
  { label: "Yield accrual — Aave",      time: "14m ago", amount: "+0.0042 USDC" },
  { label: "Deposit from principal",    time: "1h ago",  amount: "+500.00 USDC" },
  { label: "Gas reserve refill",        time: "3h ago",  amount: "-0.002 ETH"  },
  { label: "Budget reset — Task #4",    time: "6h ago",  amount: "— USDC"      },
];

const MOCK_BUDGETS = [
  { label: "Task Budget",   used: 320,  total: 500  },
  { label: "Gas Reserve",   used: 0.018, total: 0.05 },
  { label: "Yield Pool",    used: 150,  total: 500  },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-bg text-text font-mono">
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
        {/* Geometric accent — gold parallelogram panels top-left */}
        <div className="absolute top-0 left-0 pointer-events-none select-none" aria-hidden>
          <svg width="420" height="420" viewBox="0 0 420 420" fill="none">
            <polygon
              points="0,0  180,0  80,420  0,420"
              fill="#C4975A"
              fillOpacity="0.04"
            />
            <polygon
              points="100,0  240,0  140,420  60,420"
              fill="#C4975A"
              fillOpacity="0.025"
            />
            {/* Top serif lines */}
            <rect x="0" y="0" width="180" height="1" fill="#C4975A" fillOpacity="0.15" />
            <rect x="100" y="0" width="140" height="1" fill="#C4975A" fillOpacity="0.08" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-24 w-full">
          <div className="flex flex-col items-end text-right max-w-3xl ml-auto">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="flex items-center justify-end gap-3 mb-10">
                <VMark size={40} />
                <span className="font-syne font-800 text-lg tracking-widest uppercase text-gold">
                  Vesta Protocol
                </span>
              </div>

              <h1 className="font-syne font-800 text-6xl md:text-7xl leading-tight mb-6">
                <span className="gold-text">The treasury layer</span>
                <br />
                <span className="text-text">for autonomous agents.</span>
              </h1>

              <p className="text-base font-mono text-muted mb-12 max-w-lg ml-auto">
                Built for Base. Designed for what&apos;s next.
              </p>

              <div className="flex items-center justify-end gap-4">
                <Link href="/app">
                  <Button size="lg" variant="primary">Launch App</Button>
                </Link>
                <Link href="/skill.md" target="_blank">
                  <Button size="lg" variant="ghost">Read Docs</Button>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Stat strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="mt-24 pt-8 border-t border-border flex items-center gap-12 flex-wrap"
          >
            {STATS.map((s) => (
              <Stat key={s.label} label={s.label} value={s.value} sub={s.sub} gold />
            ))}
            <div className="flex items-center gap-3 ml-auto">
              <StatusDot status="live" pulse label="Base Sepolia" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────── */}
      <section id="features" className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="mb-16">
            <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-3">
              Protocol Capabilities
            </p>
            <h2 className="font-syne font-800 text-4xl text-text">
              What agents can do.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.index}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="bg-bg2 p-8 relative overflow-hidden hover:bg-bg3 transition-colors"
              >
                <span className="text-2xs font-mono tracking-widest uppercase text-muted block mb-4">
                  {f.index}
                </span>
                <h3 className="font-syne font-700 text-xl text-text mb-3">
                  {f.title}
                </h3>
                <p className="text-sm font-mono text-muted leading-relaxed">
                  {f.desc}
                </p>
                {/* Ghost letter */}
                <span
                  className="absolute bottom-4 right-4 font-syne font-800 text-8xl leading-none select-none pointer-events-none"
                  style={{ color: "rgba(30,33,24,0.8)" }}
                  aria-hidden
                >
                  {f.ghost}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DASHBOARD PREVIEW ────────────────────────────── */}
      <section className="border-t border-border bg-bg2">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="mb-12">
            <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-3">
              Dashboard
            </p>
            <h2 className="font-syne font-800 text-4xl text-text">
              Full visibility into every wallet.
            </h2>
          </div>

          {/* Mock dashboard */}
          <div className="border border-border bg-bg overflow-hidden">
            {/* Mock nav bar */}
            <div className="border-b border-border px-6 py-3 flex items-center gap-4 bg-bg2">
              <VMark size={18} />
              <div className="flex gap-6">
                {["Overview", "Holdings", "Budget", "Transfers", "Yield"].map((tab) => (
                  <span
                    key={tab}
                    className={`text-2xs font-mono tracking-widest uppercase ${
                      tab === "Overview" ? "text-gold" : "text-muted"
                    }`}
                  >
                    {tab}
                  </span>
                ))}
              </div>
              <div className="ml-auto flex items-center gap-2">
                <StatusDot status="live" pulse />
                <span className="text-2xs font-mono text-muted tracking-widest">
                  0x4f2a...d3e1
                </span>
              </div>
            </div>

            {/* Mock dashboard body */}
            <div className="grid grid-cols-12 min-h-80">
              {/* Left sidebar mock */}
              <div className="col-span-2 border-r border-border px-4 py-6 hidden lg:flex flex-col gap-2">
                {["Overview", "Holdings", "Budget", "Transfers", "Yield", "Permissions", "Audit Log"].map((item) => (
                  <span
                    key={item}
                    className={`text-2xs font-mono tracking-wider uppercase px-2 py-1.5 ${
                      item === "Overview"
                        ? "text-gold bg-dim border-l-2 border-gold pl-2"
                        : "text-muted"
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Main content mock */}
              <div className="col-span-12 lg:col-span-7 p-6 border-r border-border">
                {/* Balance */}
                <div className="mb-8">
                  <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-2">Total Balance</p>
                  <p className="font-syne font-800 text-5xl text-gold">$1,204.72</p>
                </div>

                {/* Stats 2x2 */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { label: "Allocated Budget", value: "$500.00" },
                    { label: "Spent This Period", value: "$320.00" },
                    { label: "Yield Accrued",     value: "$4.72" },
                    { label: "Pending",            value: "0" },
                  ].map((s) => (
                    <div key={s.label} className="bg-bg2 border border-border p-4">
                      <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-1">{s.label}</p>
                      <p className="font-syne font-700 text-lg text-text">{s.value}</p>
                    </div>
                  ))}
                </div>

                {/* Budget bars */}
                <div className="mb-8 flex flex-col gap-4">
                  {MOCK_BUDGETS.map((b) => (
                    <div key={b.label}>
                      <div className="flex justify-between mb-1">
                        <span className="text-2xs font-mono tracking-wider uppercase text-muted">{b.label}</span>
                        <span className="text-2xs font-mono text-muted">
                          {b.used}/{b.total}
                        </span>
                      </div>
                      <div className="progress-bar">
                        <div
                          className="progress-bar-fill"
                          style={{ width: `${Math.min(100, (b.used / b.total) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tx list */}
                <div>
                  <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-3">Recent Transactions</p>
                  <div className="flex flex-col divide-y divide-border">
                    {MOCK_TXS.map((tx) => (
                      <div key={tx.label} className="flex items-center justify-between py-2.5">
                        <div>
                          <p className="text-xs font-mono text-text">{tx.label}</p>
                          <p className="text-2xs font-mono text-muted">{tx.time}</p>
                        </div>
                        <p className="text-xs font-mono text-text">{tx.amount}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right panel mock */}
              <div className="col-span-3 p-6 hidden lg:block">
                <div className="mb-6">
                  <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-4">Agent Info</p>
                  <div className="flex flex-col gap-2">
                    {[
                      { label: "Address",   value: "0x4f2a...d3e1" },
                      { label: "Principal", value: "0x91bc...a44f" },
                      { label: "Network",   value: "Base Sepolia"  },
                      { label: "Status",    value: "Active"        },
                    ].map((r) => (
                      <div key={r.label} className="flex justify-between">
                        <span className="text-2xs font-mono text-muted tracking-wider uppercase">{r.label}</span>
                        <span className="text-2xs font-mono text-text">{r.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-4">Permissions</p>
                  <div className="flex flex-col gap-2">
                    {[
                      { action: "TRANSFER",  status: "allow" },
                      { action: "WITHDRAW",  status: "limit" },
                      { action: "YIELD",     status: "allow" },
                    ].map((p) => (
                      <div key={p.action} className="flex justify-between items-center">
                        <span className="text-2xs font-mono text-text tracking-widest uppercase">{p.action}</span>
                        <Badge variant={p.status === "allow" ? "green" : p.status === "limit" ? "gold" : "red"}>
                          {p.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <Link href="/app">
              <Button variant="outline" size="md">Open Dashboard</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── TOKEN ────────────────────────────────────────── */}
      <section id="token" className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="mb-12">
            <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-3">
              Native Token
            </p>
            <h2 className="font-syne font-800 text-4xl text-text">$VST</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border">
            {TOKEN_CELLS.map((cell) => (
              <div key={cell.label} className="bg-bg2 p-8">
                <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-3">
                  {cell.label}
                </p>
                <p className="font-syne font-700 text-2xl text-text">{cell.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────── */}
      <footer className="border-t border-border bg-bg2">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex items-center gap-3">
              <VMark size={24} />
              <span className="font-syne font-800 text-sm tracking-widest uppercase text-muted">
                Vesta Protocol
              </span>
            </div>

            <div className="flex flex-wrap gap-8">
              {[
                { label: "Protocol",  href: "/#features" },
                { label: "Token",     href: "/#token" },
                { label: "App",       href: "/app" },
                { label: "Skill",     href: "/skill.md", external: true },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  className="text-xs font-mono tracking-widest uppercase text-muted hover:text-text transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col items-end gap-2">
              <StatusDot status="live" pulse label="Base Sepolia — Live" />
              <p className="text-2xs font-mono text-muted">
                Vesta Protocol &copy; 2025. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
