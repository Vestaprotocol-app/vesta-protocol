"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { Permission } from "@/types";

const INITIAL: Permission[] = [
  { id: "1", agentAddress: "", action: "TRANSFER", value: "Max 500 USDC / day",             status: "allow", createdAt: "" },
  { id: "2", agentAddress: "", action: "WITHDRAW",  value: "Principal approval required",    status: "limit", createdAt: "" },
  { id: "3", agentAddress: "", action: "YIELD",     value: "Aave, Compound allowed",         status: "allow", createdAt: "" },
  { id: "4", agentAddress: "", action: "EXTERNAL",  value: "No external contract calls",     status: "deny",  createdAt: "" },
];

const STATUS_OPTS: Permission["status"][] = ["allow", "limit", "deny"];

const statusVariant: Record<Permission["status"], "green" | "gold" | "red"> = {
  allow: "green",
  limit: "gold",
  deny:  "red",
};

export default function PermissionsPage() {
  const [rules, setRules] = useState<Permission[]>(INITIAL);
  const [form, setForm] = useState({ action: "", value: "", status: "allow" as Permission["status"] });
  const [adding, setAdding] = useState(false);

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!form.action || !form.value) return;
    setAdding(true);
    setTimeout(() => {
      const rule: Permission = {
        id: String(Date.now()),
        agentAddress: "",
        action: form.action.toUpperCase(),
        value: form.value,
        status: form.status,
        createdAt: new Date().toISOString(),
      };
      setRules((prev) => [...prev, rule]);
      setForm({ action: "", value: "", status: "allow" });
      setAdding(false);
    }, 700);
  }

  function revoke(id: string) {
    setRules((prev) => prev.filter((r) => r.id !== id));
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Add rule form */}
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

              <Button type="submit" variant="primary" loading={adding} className="mt-1">
                Add Rule
              </Button>
            </form>
          </Card>
        </motion.div>

        {/* Rules list */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card padding="md">
            <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-6">
              Rules ({rules.length})
            </p>
            {rules.length === 0 ? (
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
                        onClick={() => revoke(rule.id)}
                        className="text-2xs font-mono text-muted hover:text-red transition-colors tracking-wider uppercase"
                      >
                        Revoke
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
    </div>
  );
}
