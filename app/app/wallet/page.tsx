"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useAccount } from "wagmi";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { formatAddress, formatAmount, formatUsd } from "@/lib/utils";

const TOKENS = [
  { symbol: "USDC", balance: 704.72,  valueUsd: 704.72,  chain: "Base Sepolia" },
  { symbol: "ETH",  balance: 0.1142,  valueUsd: 380.0,   chain: "Base Sepolia" },
  { symbol: "VST",  balance: 1200.0,  valueUsd: 120.0,   chain: "Base Sepolia" },
];

export default function WalletPage() {
  const { address } = useAccount();
  const [copied, setCopied] = useState(false);

  function copyAddress() {
    if (address) {
      navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div className="p-6 md:p-8 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-1">
          Holdings
        </p>
        <h1 className="font-syne font-800 text-3xl text-text">Agent Wallet</h1>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Token balances */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <Card padding="md">
            <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-6">
              Token Balances
            </p>
            <div className="flex flex-col divide-y divide-border">
              {TOKENS.map((token) => (
                <div key={token.symbol} className="flex items-center justify-between py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-dim border border-border flex items-center justify-center">
                      <span className="text-2xs font-mono text-gold tracking-widest">
                        {token.symbol.slice(0, 1)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-mono text-text">{token.symbol}</p>
                      <p className="text-2xs font-mono text-muted">{token.chain}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-mono text-text">
                      {formatAmount(token.balance)} {token.symbol}
                    </p>
                    <p className="text-2xs font-mono text-muted">{formatUsd(token.valueUsd)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-border mt-2">
              <div className="flex justify-between items-center">
                <span className="text-2xs font-mono tracking-widest uppercase text-muted">
                  Total Value
                </span>
                <span className="font-syne font-700 text-xl text-gold">
                  {formatUsd(TOKENS.reduce((s, t) => s + t.valueUsd, 0))}
                </span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Chain breakdown + receive */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col gap-4"
        >
          <Card padding="md">
            <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-4">
              Chain Breakdown
            </p>
            <div className="flex flex-col gap-3">
              {[{ chain: "Base Sepolia", value: 1204.72, pct: 100 }].map((c) => (
                <div key={c.chain}>
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-mono text-text">{c.chain}</span>
                    <span className="text-xs font-mono text-muted">{formatUsd(c.value)}</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-bar-fill" style={{ width: `${c.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card padding="md">
            <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-4">
              Receive Address
            </p>
            <div className="flex flex-col gap-4">
              {/* Simple address display as QR placeholder */}
              <div className="bg-dim border border-border p-6 flex items-center justify-center">
                <div className="grid grid-cols-8 gap-0.5">
                  {Array.from({ length: 64 }, (_, i) => (
                    <div
                      key={i}
                      className="w-3 h-3"
                      style={{
                        backgroundColor:
                          Math.random() > 0.5 ? "#C4975A" : "transparent",
                      }}
                    />
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 bg-dim border border-border px-3 py-2">
                <span className="text-xs font-mono text-text flex-1 truncate">
                  {address ?? "0x0000...0000"}
                </span>
                <button
                  onClick={copyAddress}
                  className="text-2xs font-mono tracking-widest uppercase text-muted hover:text-gold transition-colors whitespace-nowrap"
                >
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <p className="text-2xs font-mono text-muted">
                Send only Base-compatible tokens to this address.
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
