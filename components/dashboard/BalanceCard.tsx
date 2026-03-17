"use client";

import React from "react";
import Card from "@/components/ui/Card";
import { formatUsd } from "@/lib/utils";

interface BalanceCardProps {
  total: number;
  breakdown?: { label: string; amount: number }[];
}

export default function BalanceCard({ total, breakdown }: BalanceCardProps) {
  return (
    <Card className="col-span-2">
      <div className="flex flex-col gap-6">
        <div>
          <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-2">
            Total Balance
          </p>
          <p className="font-syne font-800 text-5xl text-gold leading-none">
            {formatUsd(total)}
          </p>
        </div>
        {breakdown && breakdown.length > 0 && (
          <div className="flex gap-8 pt-4 border-t border-border">
            {breakdown.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <span className="text-2xs font-mono tracking-widest uppercase text-muted">
                  {item.label}
                </span>
                <span className="font-syne font-700 text-lg text-text">
                  {formatUsd(item.amount)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}
