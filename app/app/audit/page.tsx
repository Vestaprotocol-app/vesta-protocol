"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { useAccount } from "wagmi";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { AuditEntry } from "@/types";
import { formatAddress } from "@/lib/utils";

type FilterType = "all" | "executed" | "blocked" | "pending";

const outcomeVariant: Record<AuditEntry["outcome"], "green" | "red" | "gold"> = {
  executed: "green",
  blocked:  "red",
  pending:  "gold",
};

function fmt(ts: string) {
  return new Date(ts).toLocaleString("en-US", {
    month: "short", day: "numeric",
    hour: "2-digit", minute: "2-digit",
    hour12: false,
  });
}

// ─── Skeleton row ─────────────────────────────────────────────────────────────
function SkeletonRow() {
  return (
    <div className="grid grid-cols-12 px-6 py-4 animate-pulse">
      <div className="col-span-3"><div className="h-2.5 w-24 bg-dim rounded" /></div>
      <div className="col-span-4"><div className="h-2.5 w-40 bg-dim rounded" /></div>
      <div className="col-span-2 flex justify-end"><div className="h-2.5 w-16 bg-dim rounded" /></div>
      <div className="col-span-2"><div className="h-2.5 w-24 bg-dim rounded" /></div>
      <div className="col-span-1 flex justify-end"><div className="h-4 w-14 bg-dim rounded" /></div>
    </div>
  );
}

const PER_PAGE = 10;

export default function AuditPage() {
  const { address } = useAccount();

  const [all,     setAll]     = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState<string | null>(null);
  const [filter,  setFilter]  = useState<FilterType>("all");
  const [page,    setPage]    = useState(0);

  // ── Fetch from API ────────────────────────────────────────────────────────
  const fetchEntries = useCallback(async () => {
    if (!address) return;
    try {
      setLoading(true);
      setError(null);
      const res  = await fetch(`/api/audit?agentAddress=${address}&limit=200`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Failed to load audit log");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const mapped: AuditEntry[] = (json.entries ?? []).map((e: any) => ({
        id:           e.id,
        timestamp:    e.created_at,
        action:       e.action,
        amount:       e.amount ?? undefined,
        token:        e.token ?? undefined,
        ruleTriggered: e.rule_triggered ?? undefined,
        outcome:      e.outcome,
        txHash:       e.tx_hash ?? undefined,
      }));
      setAll(mapped);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [address]);

  useEffect(() => {
    if (address) fetchEntries();
    else setLoading(false);
  }, [address, fetchEntries]);

  // Reset pagination when filter changes
  useEffect(() => { setPage(0); }, [filter]);

  const filtered   = filter === "all" ? all : all.filter((e) => e.outcome === filter);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const slice      = filtered.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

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

      {/* Error banner */}
      {error && (
        <div className="mb-6 border border-red/40 bg-red/10 px-4 py-3 text-xs font-mono text-red flex justify-between items-center">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="ml-4 hover:opacity-70">✕</button>
        </div>
      )}

      {/* Wallet not connected */}
      {!address && !loading && (
        <div className="border border-border p-8 text-center text-muted text-xs font-mono">
          Connect your wallet to view the audit log.
        </div>
      )}

      {(address || loading) && (
        <>
          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="flex flex-wrap gap-2 mb-6"
          >
            {(["all", "executed", "blocked", "pending"] as FilterType[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 text-2xs font-mono tracking-widest uppercase border transition-colors ${
                  filter === f
                    ? "border-gold text-gold bg-dim"
                    : "border-border text-muted hover:border-muted"
                }`}
              >
                {f}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-3">
              {!loading && (
                <span className="text-2xs font-mono text-muted">
                  {filtered.length} entries
                </span>
              )}
              <button
                onClick={fetchEntries}
                disabled={loading}
                className="text-2xs font-mono text-muted hover:text-text disabled:opacity-40 transition-colors uppercase tracking-wider"
              >
                ↻ Refresh
              </button>
            </div>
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

              {loading ? (
                <div className="divide-y divide-border">
                  {[0,1,2,3,4,5].map((i) => <SkeletonRow key={i} />)}
                </div>
              ) : slice.length === 0 ? (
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
              {!loading && totalPages > 1 && (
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
        </>
      )}
    </div>
  );
}
