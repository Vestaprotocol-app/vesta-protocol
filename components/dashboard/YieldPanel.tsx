"use client";

import React from "react";
import { YieldPosition, YieldStrategy } from "@/types";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { formatUsd, formatAmount } from "@/lib/utils";

interface YieldPanelProps {
  positions: YieldPosition[];
  strategies?: YieldStrategy[];
  compact?: boolean;
}

export default function YieldPanel({ positions, strategies, compact = false }: YieldPanelProps) {
  return (
    <div className="flex flex-col gap-4">
      {positions.length > 0 ? (
        positions.map((pos) => (
          <div
            key={`${pos.protocol}-${pos.token}`}
            className="flex items-center justify-between py-3 border-b border-border last:border-0"
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-text uppercase tracking-wider">
                  {pos.protocol}
                </span>
                <Badge variant="muted">{pos.token}</Badge>
              </div>
              <span className="text-2xs font-mono text-muted">
                {formatAmount(pos.deposited)} deposited
              </span>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="text-sm font-mono text-green">
                +{formatAmount(pos.accrued)} {pos.token}
              </span>
              <span className="text-2xs font-mono text-muted">
                {pos.apy.toFixed(2)}% APY
              </span>
            </div>
          </div>
        ))
      ) : (
        <div className="py-6 text-center text-muted text-xs font-mono tracking-wide">
          No active yield positions.
        </div>
      )}

      {!compact && strategies && strategies.length > 0 && (
        <div className="mt-4">
          <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-3">
            Available Strategies
          </p>
          {strategies.map((s) => (
            <div
              key={`${s.protocol}-${s.token}`}
              className="flex items-center justify-between py-3 border-b border-border last:border-0"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-text">{s.protocol}</span>
                <Badge variant="muted">{s.token}</Badge>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs font-mono text-gold">
                  {s.apy.toFixed(2)}% APY
                </span>
                <span className="text-2xs font-mono text-muted">
                  TVL {formatCompact(s.tvl)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function formatCompact(n: number): string {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`;
  return `$${n}`;
}
