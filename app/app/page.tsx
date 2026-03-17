"use client";

import React from "react";
import { motion } from "framer-motion";
import { useAccount } from "wagmi";
import Card from "@/components/ui/Card";
import Stat from "@/components/ui/Stat";
import Badge from "@/components/ui/Badge";
import StatusDot from "@/components/ui/StatusDot";
import BalanceCard from "@/components/dashboard/BalanceCard";
import BudgetBar from "@/components/dashboard/BudgetBar";
import TxList from "@/components/dashboard/TxList";
import PermissionPanel from "@/components/dashboard/PermissionPanel";
import { formatAddress } from "@/lib/utils";
import { useAgentWallet } from "@/hooks/useAgentWallet";
import { useBudget } from "@/hooks/useBudget";

// Mock data for UI completeness
const MOCK_TXS = [
  {
    id: "1",
    agentAddress: "0x4f2a",
    type: "transfer" as const,
    token: "USDC" as const,
    amount: 120.0,
    counterparty: "0x91bca44f",
    createdAt: new Date(Date.now() - 2 * 60000).toISOString(),
  },
  {
    id: "2",
    agentAddress: "0x4f2a",
    type: "yield" as const,
    token: "USDC" as const,
    amount: 0.0042,
    createdAt: new Date(Date.now() - 14 * 60000).toISOString(),
  },
  {
    id: "3",
    agentAddress: "0x4f2a",
    type: "deposit" as const,
    token: "USDC" as const,
    amount: 500.0,
    counterparty: "0x91bca44f",
    createdAt: new Date(Date.now() - 60 * 60000).toISOString(),
  },
  {
    id: "4",
    agentAddress: "0x4f2a",
    type: "withdrawal" as const,
    token: "ETH" as const,
    amount: 0.002,
    createdAt: new Date(Date.now() - 3 * 3600000).toISOString(),
  },
  {
    id: "5",
    agentAddress: "0x4f2a",
    type: "transfer" as const,
    token: "USDC" as const,
    amount: 50.0,
    counterparty: "0xabc123",
    createdAt: new Date(Date.now() - 6 * 3600000).toISOString(),
  },
];

const MOCK_PERMISSIONS = [
  { id: "1", agentAddress: "0x4f2a", action: "TRANSFER", value: "Max 500 USDC / day", status: "allow" as const, createdAt: "" },
  { id: "2", agentAddress: "0x4f2a", action: "WITHDRAW", value: "Principal approval required", status: "limit" as const, createdAt: "" },
  { id: "3", agentAddress: "0x4f2a", action: "YIELD",    value: "Aave, Compound allowed", status: "allow" as const, createdAt: "" },
];

const MOCK_BUDGETS = [
  { label: "Task Budget", used: 320, total: 500, token: "USDC" },
  { label: "Gas Reserve", used: 0.018, total: 0.05, token: "ETH" },
  { label: "Yield Pool",  used: 150, total: 500, token: "USDC" },
];

const fadeUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.35, ease: "easeOut" },
};

export default function DashboardPage() {
  const { address } = useAccount();

  return (
    <div className="p-6 md:p-8 max-w-6xl">
      {/* Header */}
      <motion.div {...fadeUp} className="mb-8">
        <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-1">
          Overview
        </p>
        <div className="flex items-center justify-between">
          <h1 className="font-syne font-800 text-3xl text-text">Dashboard</h1>
          <div className="flex items-center gap-3">
            <StatusDot status="live" pulse />
            <span className="text-xs font-mono text-muted">
              {address ? formatAddress(address) : "—"}
            </span>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main column */}
        <div className="xl:col-span-2 flex flex-col gap-6">
          {/* Balance */}
          <motion.div {...fadeUp} transition={{ delay: 0.05 }}>
            <BalanceCard
              total={1204.72}
              breakdown={[
                { label: "USDC",  amount: 704.72 },
                { label: "ETH",   amount: 380.0  },
                { label: "$VST",  amount: 120.0  },
              ]}
            />
          </motion.div>

          {/* Stats 2x2 */}
          <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="grid grid-cols-2 gap-4">
            {[
              { label: "Allocated Budget",  value: "$500.00",  sub: "this period"  },
              { label: "Spent This Period", value: "$320.00",  sub: "64% of limit" },
              { label: "Yield Accrued",     value: "$4.72",    sub: "via Aave"     },
              { label: "Pending Transfers", value: "0",        sub: "queued"       },
            ].map((s) => (
              <Card key={s.label} padding="md">
                <Stat label={s.label} value={s.value} sub={s.sub} />
              </Card>
            ))}
          </motion.div>

          {/* Budget bars */}
          <motion.div {...fadeUp} transition={{ delay: 0.15 }}>
            <Card padding="md">
              <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-6">
                Budget Utilization
              </p>
              <div className="flex flex-col gap-6">
                {MOCK_BUDGETS.map((b) => (
                  <BudgetBar
                    key={b.label}
                    label={b.label}
                    used={b.used}
                    total={b.total}
                    token={b.token}
                  />
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Recent transactions */}
          <motion.div {...fadeUp} transition={{ delay: 0.2 }}>
            <Card padding="md">
              <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-4">
                Recent Transactions
              </p>
              <TxList transactions={MOCK_TXS} limit={5} />
            </Card>
          </motion.div>
        </div>

        {/* Right panel */}
        <div className="flex flex-col gap-6">
          {/* Agent info */}
          <motion.div {...fadeUp} transition={{ delay: 0.1 }}>
            <Card padding="md">
              <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-4">
                Agent Info
              </p>
              <div className="flex flex-col gap-3">
                {[
                  { label: "Address",   value: address ? formatAddress(address) : "—" },
                  { label: "Principal", value: "0x91bc...a44f" },
                  { label: "Network",   value: "Base Sepolia" },
                  { label: "Contract",  value: "—" },
                ].map((r) => (
                  <div key={r.label} className="flex justify-between items-center">
                    <span className="text-2xs font-mono tracking-wider uppercase text-muted">
                      {r.label}
                    </span>
                    <span className="text-2xs font-mono text-text">{r.value}</span>
                  </div>
                ))}
                <div className="flex justify-between items-center pt-2 border-t border-border">
                  <span className="text-2xs font-mono tracking-wider uppercase text-muted">Status</span>
                  <Badge variant="green">Active</Badge>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Permissions */}
          <motion.div {...fadeUp} transition={{ delay: 0.15 }}>
            <Card padding="md">
              <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-4">
                Permissions
              </p>
              <PermissionPanel permissions={MOCK_PERMISSIONS} compact />
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
