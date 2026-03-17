"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { YieldPosition, YieldStrategy } from "@/types";
import { formatAmount, formatUsd } from "@/lib/utils";

const POSITIONS: YieldPosition[] = [
  { protocol: "Aave",     token: "USDC", deposited: 200, accrued: 3.14, apy: 5.72 },
  { protocol: "Compound", token: "ETH",  deposited: 0.05, accrued: 0.00012, apy: 2.31 },
];

const STRATEGIES: YieldStrategy[] = [
  { protocol: "Aave",     token: "USDC", apy: 5.72, tvl: 12400000, available: true },
  { protocol: "Aave",     token: "ETH",  apy: 3.10, tvl: 8200000,  available: true },
  { protocol: "Compound", token: "USDC", apy: 4.85, tvl: 6900000,  available: true },
  { protocol: "Compound", token: "ETH",  apy: 2.31, tvl: 3100000,  available: true },
];

function formatCompact(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`;
  return `$${n}`;
}

export default function YieldPage() {
  const [depositForm, setDepositForm] = useState({ protocol: "Aave", token: "USDC", amount: "" });
  const [depositing, setDepositing] = useState(false);

  function handleDeposit(e: React.FormEvent) {
    e.preventDefault();
    if (!depositForm.amount) return;
    setDepositing(true);
    setTimeout(() => {
      setDepositing(false);
      setDepositForm((f) => ({ ...f, amount: "" }));
    }, 1000);
  }

  const totalAccrued = POSITIONS.reduce((s, p) => s + p.accrued, 0);

  return (
    <div className="p-6 md:p-8 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-1">Yield</p>
        <h1 className="font-syne font-800 text-3xl text-text">Yield Engine</h1>
      </motion.div>

      {/* Summary bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="grid grid-cols-3 gap-px bg-border mb-6"
      >
        {[
          { label: "Active Positions", value: String(POSITIONS.length) },
          { label: "Total Deposited",  value: formatUsd(POSITIONS.reduce((s, p) => s + p.deposited, 0)) },
          { label: "Total Accrued",    value: `+${formatAmount(totalAccrued)} USDC` },
        ].map((s) => (
          <div key={s.label} className="bg-bg2 p-5">
            <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-1">{s.label}</p>
            <p className="font-syne font-700 text-xl text-gold">{s.value}</p>
          </div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Active positions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card padding="md">
            <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-6">
              Active Positions
            </p>
            {POSITIONS.length === 0 ? (
              <div className="py-8 text-center text-muted text-xs font-mono">
                No active positions.
              </div>
            ) : (
              <div className="flex flex-col divide-y divide-border">
                {POSITIONS.map((pos) => (
                  <div key={`${pos.protocol}-${pos.token}`} className="py-4 first:pt-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-mono text-text">{pos.protocol}</span>
                        <Badge variant="muted">{pos.token}</Badge>
                      </div>
                      <span className="text-xs font-mono text-gold">{pos.apy.toFixed(2)}% APY</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-2xs font-mono text-muted">
                        {formatAmount(pos.deposited)} {pos.token} deposited
                      </span>
                      <span className="text-xs font-mono text-green">
                        +{formatAmount(pos.accrued)} {pos.token}
                      </span>
                    </div>
                    <div className="flex gap-3 mt-3">
                      <Button variant="ghost" size="sm">Withdraw</Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </motion.div>

        {/* Deposit form + strategies */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex flex-col gap-4"
        >
          <Card padding="md">
            <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-4">
              Deposit
            </p>
            <form onSubmit={handleDeposit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-2xs font-mono tracking-widest uppercase text-muted">
                    Protocol
                  </label>
                  <select
                    value={depositForm.protocol}
                    onChange={(e) => setDepositForm((f) => ({ ...f, protocol: e.target.value }))}
                    className="bg-dim border border-border px-3 py-2 text-xs font-mono text-text focus:border-gold focus:outline-none"
                  >
                    <option value="Aave">Aave</option>
                    <option value="Compound">Compound</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-2xs font-mono tracking-widest uppercase text-muted">
                    Token
                  </label>
                  <select
                    value={depositForm.token}
                    onChange={(e) => setDepositForm((f) => ({ ...f, token: e.target.value }))}
                    className="bg-dim border border-border px-3 py-2 text-xs font-mono text-text focus:border-gold focus:outline-none"
                  >
                    <option value="USDC">USDC</option>
                    <option value="ETH">ETH</option>
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-2xs font-mono tracking-widest uppercase text-muted">
                  Amount
                </label>
                <input
                  type="number"
                  value={depositForm.amount}
                  onChange={(e) => setDepositForm((f) => ({ ...f, amount: e.target.value }))}
                  placeholder="100"
                  min="0"
                  step="any"
                  className="bg-dim border border-border px-3 py-2 text-xs font-mono text-text placeholder-muted focus:border-gold focus:outline-none"
                />
              </div>
              <Button type="submit" variant="primary" loading={depositing}>
                Deposit to {depositForm.protocol}
              </Button>
            </form>
          </Card>

          <Card padding="md">
            <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-4">
              Available Strategies
            </p>
            <div className="flex flex-col divide-y divide-border">
              {STRATEGIES.map((s) => (
                <div key={`${s.protocol}-${s.token}`} className="py-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-text">{s.protocol}</span>
                    <Badge variant="muted">{s.token}</Badge>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono text-gold">{s.apy.toFixed(2)}%</span>
                    <span className="text-2xs font-mono text-muted">{formatCompact(s.tvl)}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
