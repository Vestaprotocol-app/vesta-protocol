"use client";

import React from "react";
import { Transaction } from "@/types";
import { formatAmount, formatAddress, timeAgo } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface TxListProps {
  transactions: Transaction[];
  limit?: number;
}

const typeLabel: Record<Transaction["type"], string> = {
  deposit:    "Deposit",
  withdrawal: "Withdrawal",
  transfer:   "Transfer",
  yield:      "Yield",
};

export default function TxList({ transactions, limit = 5 }: TxListProps) {
  const items = transactions.slice(0, limit);

  if (items.length === 0) {
    return (
      <div className="py-8 text-center text-muted text-xs font-mono tracking-wide">
        No transactions yet.
      </div>
    );
  }

  return (
    <div className="flex flex-col divide-y divide-border">
      {items.map((tx) => (
        <div
          key={tx.id}
          className="flex items-center justify-between py-3 hover:bg-bg3 px-1 transition-colors"
        >
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-mono text-text">
              {typeLabel[tx.type]}
              {tx.counterparty ? ` — ${formatAddress(tx.counterparty)}` : ""}
            </span>
            <span className="text-2xs font-mono text-muted">
              {timeAgo(tx.createdAt)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "text-sm font-mono font-400",
                tx.type === "deposit" || tx.type === "yield"
                  ? "text-green"
                  : "text-text"
              )}
            >
              {tx.type === "deposit" || tx.type === "yield" ? "+" : "-"}
              {formatAmount(tx.amount)} {tx.token}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
