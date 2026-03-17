"use client";

import React from "react";
import { budgetPercent, formatUsd } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface BudgetBarProps {
  label: string;
  used: number;
  total: number;
  token?: string;
  className?: string;
}

export default function BudgetBar({
  label,
  used,
  total,
  token = "USDC",
  className,
}: BudgetBarProps) {
  const pct = budgetPercent(used, total);
  const isHigh = pct >= 80;
  const isMid = pct >= 50 && pct < 80;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-center justify-between">
        <span className="text-2xs font-mono tracking-wider uppercase text-muted">
          {label}
        </span>
        <span className="text-2xs font-mono text-muted">
          {formatUsd(used)} / {formatUsd(total)} {token}
        </span>
      </div>
      <div className="progress-bar">
        <div
          className={cn(
            "progress-bar-fill",
            isHigh && "[background:var(--red)]",
            isMid && "[background:var(--gold)]",
            !isHigh && !isMid && "[background:var(--green)]"
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex justify-end">
        <span className={cn(
          "text-2xs font-mono",
          isHigh ? "text-red" : isMid ? "text-gold" : "text-muted"
        )}>
          {pct}%
        </span>
      </div>
    </div>
  );
}
