"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { useAccount } from "wagmi";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { Permission } from "@/types";

const STATUS_OPTS: Permission["status"][] = ["allow", "limit", "deny"];

const statusVariant: Record<Permission["status"], "green" | "gold" | "red"> = {
  allow: "green",
  limit: "gold",
  deny:  "red",
};

// ─── Skeleton loader ─────────────────────────────────────────────────────────
function SkeletonRow() {
  return (
    <div className="py-4 first:pt-0 animate-pulse">
      <div className="flex items-center justify-between mb-2">
        <div className="flex gap-2">
          <div className="h-3 w-20 bg-dim rounded" />
          <div className="h-3 w-10 bg-dim rounded" />
        </div>
        <div className="h-3 w-10 bg-dim rounded" />
      </div>
      <div className="h-2 w-40 bg-dim rounded" />
    </div>
  );
}

export default function PermissionsPage() {
  const { address } = useAccount();

  const [rules,   setRules]   = useState<Permission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState<string | null>(null);
  const [form,    setForm]    = useState({ action: "", value: "", status: "allow" as Permission["status"] });
  const [saving,  setSaving]  = useState(false);
  const [revoking, setRevoking] = useState<string | null>(null);

  // ── Fetch from API ────────────────────────────────────────────────────────
  const fetchRules = useCallback(async () => {
    if (!address) return;
    try {
      setLoading(true);
      setError(null);
      const res  = await fetch(`/api/permissions?agentAddress=${address}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Failed to load permissions");
      // Map snake_case DB fields to camelCase type
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const mapped: Permission[] = (json.permissions ?? []).map((p: any) => ({
        id:           p.id,
        agentAddress: p.agent_address,
        action:       p.action,
        value:        p.value,
        status:       p.status,
        createdAt:    p.created_at,
      }));
      setRules(mapped);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [address]);

  useEffect(() => {
    if (address) fetchRules();
    else setLoading(false);
  }, [address, fetchRules]);

  // ── Add rule ──────────────────────────────────────────────────────────────
  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!form.action || !form.value || !address) return;
    setSaving(true);
    try {
      const res  = await fetch("/api/permissions", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({
          agentAddress: address,
          action:       form.action.toUpperCase(),
          value:        form.value,
          status:       form.status,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Failed to add permission");
      setForm({ action: "", value: "", status: "allow" });
      await fetchRules();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  // ── Revoke rule ───────────────────────────────────────────────────────────
  async function revoke(rule: Permission) {
    if (!address) return;
    setRevoking(rule.id);
    try {
      const res  = await fetch("/api/permissions", {
        method:  "DELETE",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ agentAddress: address, action: rule.action }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Failed to revoke permission");
      await fetchRules();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setRevoking(null);
    }
  }

  return (
    <div className="p-6 md:p-8 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-1">Access Control</p>
        <h1 className="font-syne font-800 text-3xl text-text">Permission Layer</h1>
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
          Connect your wallet to manage permissions.
        </div>
      )}

      {address && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* ── Add rule form ─────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            <Card padding="md">
              <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-6">
                Add Rule
              </p>
              <form onSubmit={handleAdd} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-2xs font-mono tracking-widest uppercase text-muted">
                    Action
                  </label>
                  <input
                    type="text"
                    value={form.action}
                    onChange={(e) => setForm((f) => ({ ...f, action: e.target.value }))}
                    placeholder="TRANSFER"
                    className="bg-dim border border-border px-3 py-2 text-xs font-mono text-text placeholder-muted focus:border-gold focus:outline-none uppercase tracking-wider"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-2xs font-mono tracking-widest uppercase text-muted">
                    Scope / Value
                  </label>
                  <input
                    type="text"
                    value={form.value}
                    onChange={(e) => setForm((f) => ({ ...f, value: e.target.value }))}
                    placeholder="Max 100 USDC"
                    className="bg-dim border border-border px-3 py-2 text-xs font-mono text-text placeholder-muted focus:border-gold focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-2xs font-mono tracking-widest uppercase text-muted">
                    Status
                  </label>
                  <div className="flex gap-2">
                    {STATUS_OPTS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, status: s }))}
                        className={`flex-1 py-2 text-2xs font-mono tracking-widest uppercase border transition-colors ${
                          form.status === s
                            ? s === "allow"
                              ? "bg-green/20 border-green text-green"
                              : s === "limit"
                              ? "bg-gold/10 border-gold text-gold"
                              : "bg-red/20 border-red text-red"
                            : "bg-transparent border-border text-muted"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <Button type="submit" variant="primary" loading={saving} className="mt-1">
                  Add Rule
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* ── Rules list ───────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card padding="md">
              <div className="flex items-center justify-between mb-6">
                <p className="text-2xs font-mono tracking-widest uppercase text-muted">
                  Rules {!loading && `(${rules.length})`}
                </p>
                {!loading && (
                  <button
                    onClick={fetchRules}
                    className="text-2xs font-mono text-muted hover:text-text transition-colors uppercase tracking-wider"
                  >
                    ↻ Refresh
                  </button>
                )}
              </div>

              {loading ? (
                <div className="flex flex-col divide-y divide-border">
                  {[0, 1, 2, 3].map((i) => <SkeletonRow key={i} />)}
                </div>
              ) : rules.length === 0 ? (
                <div className="py-8 text-center text-muted text-xs font-mono">
                  No rules defined.
                </div>
              ) : (
                <div className="flex flex-col divide-y divide-border">
                  {rules.map((rule) => (
                    <div key={rule.id} className="py-4 first:pt-0">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-text uppercase tracking-wider">
                            {rule.action}
                          </span>
                          <Badge variant={statusVariant[rule.status]}>{rule.status}</Badge>
                        </div>
                        <button
                          onClick={() => revoke(rule)}
                          disabled={revoking === rule.id}
                          className="text-2xs font-mono text-muted hover:text-red transition-colors tracking-wider uppercase disabled:opacity-40"
                        >
                          {revoking === rule.id ? "..." : "Revoke"}
                        </button>
                      </div>
                      <p className="text-2xs font-mono text-muted">{rule.value}</p>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </motion.div>
        </div>
      )}
    </div>
  );
}
