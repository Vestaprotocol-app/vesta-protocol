"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import TxList from "@/components/dashboard/TxList";
import { Transaction } from "@/types";
import { formatAddress } from "@/lib/utils";

const PENDING: { id: string; to: string; token: string; amount: number; queued: string }[] = [];

const HISTORY: Transaction[] = [
  {
    id: "h1",
    agentAddress: "",
    type: "transfer",
    token: "USDC",
    amount: 120,
    counterparty: "0x91bca44f",
    createdAt: new Date(Date.now() - 2 * 60000).toISOString(),
  },
  {
    id: "h2",
    agentAddress: "",
    type: "transfer",
    token: "USDC",
    amount: 50,
    counterparty: "0xabc12345",
    createdAt: new Date(Date.now() - 6 * 3600000).toISOString(),
  },
];

export default function TransferPage() {
  const [form, setForm] = useState({ to: "", amount: "", token: "USDC" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!form.to || !form.amount) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setForm({ to: "", amount: "", token: "USDC" });
      setTimeout(() => setSent(false), 3000);
    }, 1200);
  }

  return (
    <div className="p-6 md:p-8 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-1">Settlement</p>
        <h1 className="font-syne font-800 text-3xl text-text">Inter-Agent Transfers</h1>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Send form */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <Card padding="md">
            <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-6">
              Send Tokens
            </p>
            {sent && (
              <div className="mb-4 bg-green/10 border border-green px-3 py-2">
                <p className="text-xs font-mono text-green">Transfer submitted. Check audit log for status.</p>
              </div>
            )}
            <form onSubmit={handleSend} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-2xs font-mono tracking-widest uppercase text-muted">
                  Recipient Agent Address
                </label>
                <input
                  type="text"
                  value={form.to}
                  onChange={(e) => setForm((f) => ({ ...f, to: e.target.value }))}
                  placeholder="0x..."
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
                    placeholder="100"
                    min="0"
                    step="any"
                    className="bg-dim border border-border px-3 py-2 text-xs font-mono text-text placeholder-muted focus:border-gold focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="bg-dim border border-border p-3 flex flex-col gap-2">
                <div className="flex justify-between">
                  <span className="text-2xs font-mono text-muted uppercase tracking-wider">Budget Check</span>
                  <Badge variant="green">Within Limit</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-2xs font-mono text-muted uppercase tracking-wider">Network</span>
                  <span className="text-2xs font-mono text-text">Base Sepolia</span>
                </div>
              </div>

              <Button type="submit" variant="primary" loading={sending}>
                Send Transfer
              </Button>
            </form>
          </Card>
        </motion.div>

        {/* Pending + history */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col gap-4"
        >
          <Card padding="md">
            <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-4">
              Pending Queue
            </p>
            {PENDING.length === 0 ? (
              <div className="py-6 text-center text-muted text-xs font-mono">
                No pending transfers.
              </div>
            ) : (
              <div className="flex flex-col divide-y divide-border">
                {PENDING.map((p) => (
                  <div key={p.id} className="py-3 flex justify-between items-center">
                    <div>
                      <p className="text-xs font-mono text-text">{formatAddress(p.to)}</p>
                      <p className="text-2xs font-mono text-muted">{p.queued}</p>
                    </div>
                    <Badge variant="gold">{p.amount} {p.token}</Badge>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <Card padding="md">
            <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-4">
              Transfer History
            </p>
            <TxList transactions={HISTORY} />
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
