"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { AuditEntry } from "@/types";
import { formatAddress } from "@/lib/utils";

const ALL_ENTRIES: AuditEntry[] = [
  { id: "1", timestamp: new Date(Date.now() - 2 * 60000).toISOString(),    action: "Transfer to 0x91bc...a44f",  amount: 120,   token: "USDC", ruleTriggered: "TRANSFER / allow",   outcome: "executed" },
  { id: "2", timestamp: new Date(Date.now() - 14 * 60000).toISOString(),   action: "Yield accrual — Aave",       amount: 0.004, token: "USDC", ruleTriggered: "YIELD / allow",       outcome: "executed" },
  { id: "3", timestamp: new Date(Date.now() - 60 * 60000).toISOString(),   action: "Deposit from principal",     amount: 500,   token: "USDC", ruleTriggered: "—",                   outcome: "executed" },
  { id: "4", timestamp: new Date(Date.now() - 3 * 3600000).toISOString(),  action: "Withdrawal request",         amount: 200,   token: "USDC", ruleTriggered: "WITHDRAW / limit",    outcome: "blocked"  },
  { id: "5", timestamp: new Date(Date.now() - 6 * 3600000).toISOString(),  action: "Transfer to 0xabc1...2345",  amount: 50,    token: "USDC", ruleTriggered: "TRANSFER / allow",   outcome: "executed" },
  { id: "6", timestamp: new Date(Date.now() - 12 * 3600000).toISOString(), action: "External call attempt",      amount: 0,     token: undefined, ruleTriggered: "EXTERNAL / deny", outcome: "blocked"  },
  { id: "7", timestamp: new Date(Date.now() - 24 * 3600000).toISOString(), action: "Budget reset — Task Budget", amount: 0,     token: undefined, ruleTriggered: "—",               outcome: "executed" },
  { id: "8", timestamp: new Date(Date.now() - 36 * 3600000).toISOString(), action: "Deposit to Compound",        amount: 0.05,  token: "ETH",  ruleTriggered: "YIELD / allow",       outcome: "executed" },
];

type FilterType = "all" | "executed" | "blocked" | "pending";

export default function AuditPage() {
  const [filter, setFilter] = useState<FilterType>("all");
  const [page, setPage] = useState(0);
  const PER_PAGE = 5;

  const filtered =
    filter === "all"
      ? ALL_ENTRIES
      : ALL_ENTRIES.filter((e) => e.outcome === filter);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const slice = filtered.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  function fmt(ts: string) {
    const d = new Date(ts);
    return d.toLocaleString("en-US", {
      month: "short", day: "numeric",
      hour: "2-digit", minute: "2-digit",
      hour12: false,
    });
  }

  const outcomeVariant: Record<AuditEntry["outcome"], "green" | "red" | "gold"> = {
    executed: "green",
    blocked:  "red",
    pending:  "gold",
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-1">Transparency</p>
        <h1 className="font-syne font-800 text-3xl text-text">Audit Log</h1>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="flex gap-2 mb-6"
      >
        {(["all", "executed", "blocked", "pending"] as FilterType[]).map((f) => (
          <button
            key={f}
            onClick={() => { setFilter(f); setPage(0); }}
            className={`px-3 py-1.5 text-2xs font-mono tracking-widest uppercase border transition-colors ${
              filter === f
                ? "border-gold text-gold bg-dim"
                : "border-border text-muted hover:border-muted"
            }`}
          >
            {f}
          </button>
        ))}
        <span className="ml-auto text-2xs font-mono text-muted self-center">
          {filtered.length} entries
        </span>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card padding="none">
          {/* Header */}
          <div className="grid grid-cols-12 px-6 py-3 border-b border-border bg-bg2">
            <span className="col-span-3 text-2xs font-mono tracking-widest uppercase text-muted">Timestamp</span>
            <span className="col-span-4 text-2xs font-mono tracking-widest uppercase text-muted">Action</span>
            <span className="col-span-2 text-2xs font-mono tracking-widest uppercase text-muted text-right">Amount</span>
            <span className="col-span-2 text-2xs font-mono tracking-widest uppercase text-muted">Rule</span>
            <span className="col-span-1 text-2xs font-mono tracking-widest uppercase text-muted text-right">Result</span>
          </div>

          {slice.length === 0 ? (
            <div className="px-6 py-12 text-center text-muted text-xs font-mono">
              No entries for this filter.
            </div>
          ) : (
            <div className="divide-y divide-border">
              {slice.map((entry) => (
                <div
                  key={entry.id}
                  className="grid grid-cols-12 px-6 py-4 hover:bg-bg3 transition-colors"
                >
                  <span className="col-span-3 text-2xs font-mono text-muted">
                    {fmt(entry.timestamp)}
                  </span>
                  <span className="col-span-4 text-xs font-mono text-text pr-4">
                    {entry.action}
                    {entry.txHash && (
                      <span className="block text-2xs text-muted">{formatAddress(entry.txHash)}</span>
                    )}
                  </span>
                  <span className="col-span-2 text-xs font-mono text-text text-right pr-4">
                    {entry.amount ? `${entry.amount} ${entry.token ?? ""}` : "—"}
                  </span>
                  <span className="col-span-2 text-2xs font-mono text-muted">
                    {entry.ruleTriggered ?? "—"}
                  </span>
                  <div className="col-span-1 flex justify-end">
                    <Badge variant={outcomeVariant[entry.outcome]}>{entry.outcome}</Badge>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-6 py-3 border-t border-border flex items-center justify-between">
              <button
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                className="text-2xs font-mono tracking-widest uppercase text-muted hover:text-text disabled:opacity-30 transition-colors"
              >
                Prev
              </button>
              <span className="text-2xs font-mono text-muted">
                {page + 1} / {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={page === totalPages - 1}
                className="text-2xs font-mono tracking-widest uppercase text-muted hover:text-text disabled:opacity-30 transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </Card>
      </motion.div>
    </div>
  );
}
