"use client";

import { useState, useEffect } from "react";
import { useAccount } from "wagmi";
import { YieldPosition, YieldStrategy } from "@/types";

// Static strategy definitions (would be fetched from chain / API in production)
const STRATEGIES: YieldStrategy[] = [
  { protocol: "Aave",     token: "USDC", apy: 5.72, tvl: 12400000, available: true },
  { protocol: "Aave",     token: "ETH",  apy: 3.10, tvl: 8200000,  available: true },
  { protocol: "Compound", token: "USDC", apy: 4.85, tvl: 6900000,  available: true },
  { protocol: "Compound", token: "ETH",  apy: 2.31, tvl: 3100000,  available: true },
];

export function useYield() {
  const { address } = useAccount();
  const [positions, setPositions] = useState<YieldPosition[]>([]);
  const [loading, setLoading]     = useState(false);

  useEffect(() => {
    if (!address) return;
    // In production: fetch from /api/yield?address=...
    // Using mock data for MVP
    setPositions([
      { protocol: "Aave",     token: "USDC", deposited: 200,  accrued: 3.14,    apy: 5.72 },
      { protocol: "Compound", token: "ETH",  deposited: 0.05, accrued: 0.00012, apy: 2.31 },
    ]);
  }, [address]);

  async function deposit(protocol: string, token: string, amount: number) {
    setLoading(true);
    try {
      const res = await fetch("/api/yield", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ action: "deposit", protocol, token, amount, agentAddress: address }),
      });
      if (!res.ok) throw new Error("Deposit failed");
    } finally {
      setLoading(false);
    }
  }

  async function withdraw(protocol: string, token: string, amount: number) {
    setLoading(true);
    try {
      const res = await fetch("/api/yield", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ action: "withdraw", protocol, token, amount, agentAddress: address }),
      });
      if (!res.ok) throw new Error("Withdraw failed");
    } finally {
      setLoading(false);
    }
  }

  return {
    positions,
    strategies: STRATEGIES,
    loading,
    deposit,
    withdraw,
  };
}
