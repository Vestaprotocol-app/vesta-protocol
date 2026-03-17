"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import BudgetBar from "@/components/dashboard/BudgetBar";
import { Budget } from "@/types";
import { formatUsd, budgetPercent } from "@/lib/utils";

const INITIAL_BUDGETS: Budget[] = [
  {
    id: "1",
    agentAddress: "",
    name: "Task Budget",
    token: "USDC",
    amount: 500,
    used: 320,
    windowSeconds: 86400,
    resetAt: new Date(Date.now() + 12 * 3600000).toISOString(),
    createdAt: "",
  },
  {
    id: "2",
    agentAddress: "",
    name: "Gas Reserve",
    token: "ETH",
    amount: 0.05,
    used: 0.018,
    windowSeconds: 604800,
    resetAt: new Date(Date.now() + 5 * 86400000).toISOString(),
    createdAt: "",
  },
  {
    id: "3",
    agentAddress: "",
    name: "Yield Pool",
    token: "USDC",
    amount: 500,
    used: 150,
    windowSeconds: 2592000,
    resetAt: new Date(Date.now() + 20 * 86400000).toISOString(),
    createdAt: "",
  },
];

const WINDOW_OPTIONS = [
  { label: "1 day",   value: 86400 },
  { label: "7 days",  value: 604800 },
  { label: "30 days", value: 2592000 },
];

export default function BudgetPage() {
  const [budgets, setBudgets] = useState<Budget[]>(INITIAL_BUDGETS);
  const [form, setForm] = useState({
    name: "",
    token: "USDC",
    amount: "",
    windowSeconds: 86400,
  });
  const [creating, setCreating] = useState(false);

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.amount) return;
    setCreating(true);
    setTimeout(() => {
      const newBudget: Budget = {
        id: String(Date.now()),
        agentAddress: "",
        name: form.name,
        token: form.token as "USDC" | "ETH" | "VST",
        amount: parseFloat(form.amount),
        used: 0,
        windowSeconds: form.windowSeconds,
        resetAt: new Date(Date.now() + form.windowSeconds * 1000).toISOString(),
        createdAt: new Date().toISOString(),
      };
      setBudgets((prev) => [...prev, newBudget]);
      setForm({ name: "", token: "USDC", amount: "", windowSeconds: 86400 });
      setCreating(false);
    }, 800);
  }

  function handleRevoke(id: string) {
    setBudgets((prev) => prev.filter((b) => b.id !== id));
  }

  return (
    <div className="p-6 md:p-8 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-1">Management</p>
        <h1 className="font-syne font-800 text-3xl text-text">Budget Controls</h1>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Create form */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <Card padding="md">
            <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-6">
              Create Budget
            </p>
            <form onSubmit={handleCreate} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-2xs font-mono tracking-widest uppercase text-muted">
                  Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Task Budget"
                  className="bg-dim border border-border px-3 py-2 text-xs font-mono text-text placeholder-muted focus:border-gold focus:outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-2xs font-mono tracking-widest uppercase text-muted">
                    Token
                  </label>
                  <select
                    value={form.token}
                    onChange={(e) => setForm((f) => ({ ...f, token: e.target.value }))}
                    className="bg-dim border border-border px-3 py-2 text-xs font-mono text-text focus:border-gold focus:outline-none transition-colors"
                  >
                    <option value="USDC">USDC</option>
                    <option value="ETH">ETH</option>
                    <option value="VST">VST</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-2xs font-mono tracking-widest uppercase text-muted">
                    Amount
                  </label>
                  <input
                    type="number"
                    value={form.amount}
                    onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                    placeholder="500"
                    min="0"
                    step="any"
                    className="bg-dim border border-border px-3 py-2 text-xs font-mono text-text placeholder-muted focus:border-gold focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-2xs font-mono tracking-widest uppercase text-muted">
                  Time Window
                </label>
                <select
                  value={form.windowSeconds}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, windowSeconds: parseInt(e.target.value) }))
                  }
                  className="bg-dim border border-border px-3 py-2 text-xs font-mono text-text focus:border-gold focus:outline-none transition-colors"
                >
                  {WINDOW_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>

              <Button type="submit" variant="primary" size="md" loading={creating} className="mt-2">
                Create Budget
              </Button>
            </form>
          </Card>
        </motion.div>

        {/* Active budgets */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card padding="md">
            <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-6">
              Active Budgets ({budgets.length})
            </p>
            {budgets.length === 0 ? (
              <div className="py-8 text-center text-muted text-xs font-mono">
                No active budgets.
              </div>
            ) : (
              <div className="flex flex-col divide-y divide-border">
                {budgets.map((b) => {
                  const pct = budgetPercent(b.used, b.amount);
                  return (
                    <div key={b.id} className="py-4 first:pt-0">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="text-xs font-mono text-text">{b.name}</p>
                          <p className="text-2xs font-mono text-muted mt-0.5">
                            {formatUsd(b.used)} / {formatUsd(b.amount)} {b.token}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={pct >= 80 ? "red" : pct >= 50 ? "gold" : "green"}>
                            {pct}%
                          </Badge>
                          <button
                            onClick={() => handleRevoke(b.id)}
                            className="text-2xs font-mono text-muted hover:text-red transition-colors tracking-wider uppercase"
                          >
                            Revoke
                          </button>
                        </div>
                      </div>
                      <div className="progress-bar">
                        <div
                          className="progress-bar-fill"
                          style={{
                            width: `${pct}%`,
                            background: pct >= 80 ? "var(--red)" : pct >= 50 ? "var(--gold)" : "var(--green)",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
