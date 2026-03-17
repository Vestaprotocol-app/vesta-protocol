"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useAccount, useBalance } from "wagmi";
import { baseSepolia } from "wagmi/chains";
import Card from "@/components/ui/Card";
import { formatAddress, formatAmount, formatUsd } from "@/lib/utils";

// USDC on Base Sepolia
const USDC_SEPOLIA = "0x036CbD53842c5426634e7929541eC2318f3dCF7e" as const;

function SkeletonBalance() {
  return (
    <div className="flex items-center justify-between py-4 animate-pulse">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-dim rounded" />
        <div className="flex flex-col gap-1">
          <div className="h-3 w-10 bg-dim rounded" />
          <div className="h-2 w-20 bg-dim rounded" />
        </div>
      </div>
      <div className="flex flex-col gap-1 items-end">
        <div className="h-3 w-20 bg-dim rounded" />
        <div className="h-2 w-12 bg-dim rounded" />
      </div>
    </div>
  );
}

export default function WalletPage() {
  const { address, isConnected } = useAccount();
  const [copied, setCopied] = useState(false);

  // Live on-chain balances
  const { data: ethBal,  isLoading: ethLoading  } = useBalance({
    address,
    chainId: baseSepolia.id,
  });
  const { data: usdcBal, isLoading: usdcLoading } = useBalance({
    address,
    token:   USDC_SEPOLIA,
    chainId: baseSepolia.id,
  });

  // Derived values
  const ethValue  = ethBal  ? parseFloat(ethBal.formatted)  : 0;
  const usdcValue = usdcBal ? parseFloat(usdcBal.formatted) : 0;

  // Placeholder VST (no contract deployed yet)
  const vstValue  = 0;

  const totalUsd = usdcValue + ethValue * 3320 + vstValue; // rough ETH price

  const loading = ethLoading || usdcLoading;

  function copyAddress() {
    if (address) {
      navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  // Deterministic pixel pattern from address (no random on re-render)
  const [pattern, setPattern] = useState<boolean[]>([]);
  useEffect(() => {
    if (!address) return;
    const arr: boolean[] = [];
    for (let i = 0; i < 64; i++) {
      const charCode = address.charCodeAt((i * 3) % address.length) + i;
      arr.push(charCode % 2 === 0);
    }
    setPattern(arr);
  }, [address]);

  return (
    <div className="p-6 md:p-8 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-1">Holdings</p>
        <h1 className="font-syne font-800 text-3xl text-text">Agent Wallet</h1>
      </motion.div>

      {!isConnected ? (
        <div className="border border-border p-8 text-center text-muted text-xs font-mono">
          Connect your wallet to view holdings.
        </div>
      ) : (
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

              {loading ? (
                <div className="flex flex-col divide-y divide-border">
                  <SkeletonBalance />
                  <SkeletonBalance />
                  <SkeletonBalance />
                </div>
              ) : (
                <div className="flex flex-col divide-y divide-border">
                  {[
                    { symbol: "USDC", balance: usdcValue, valueUsd: usdcValue,         chain: "Base Sepolia" },
                    { symbol: "ETH",  balance: ethValue,  valueUsd: ethValue * 3320,    chain: "Base Sepolia" },
                    { symbol: "VST",  balance: vstValue,  valueUsd: vstValue,           chain: "Base Sepolia" },
                  ].map((token) => (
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
              )}

              <div className="pt-4 border-t border-border mt-2">
                <div className="flex justify-between items-center">
                  <span className="text-2xs font-mono tracking-widest uppercase text-muted">
                    Total Value
                  </span>
                  {loading ? (
                    <div className="h-5 w-20 bg-dim animate-pulse rounded" />
                  ) : (
                    <span className="font-syne font-700 text-xl text-gold">
                      {formatUsd(totalUsd)}
                    </span>
                  )}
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
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-mono text-text">Base Sepolia</span>
                    <span className="text-xs font-mono text-muted">
                      {loading ? "..." : formatUsd(totalUsd)}
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-bar-fill" style={{ width: "100%" }} />
                  </div>
                </div>
              </div>
            </Card>

            <Card padding="md">
              <p className="text-2xs font-mono tracking-widest uppercase text-muted mb-4">
                Receive Address
              </p>
              <div className="flex flex-col gap-4">
                {/* Deterministic pixel art QR-placeholder */}
                <div className="bg-dim border border-border p-6 flex items-center justify-center">
                  <div className="grid grid-cols-8 gap-0.5">
                    {(pattern.length ? pattern : Array(64).fill(false)).map((on, i) => (
                      <div
                        key={i}
                        className="w-3 h-3"
                        style={{ backgroundColor: on ? "#C4975A" : "transparent" }}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-dim border border-border px-3 py-2">
                  <span className="text-xs font-mono text-text flex-1 truncate">
                    {address ? formatAddress(address) : "0x0000...0000"}
                  </span>
                  <button
                    onClick={copyAddress}
                    className="text-2xs font-mono tracking-widest uppercase text-muted hover:text-gold transition-colors whitespace-nowrap"
                  >
                    {copied ? "Copied ✓" : "Copy"}
                  </button>
                </div>
                <p className="text-2xs font-mono text-muted">
                  Send only Base-compatible tokens to this address.
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      )}
    </div>
  );
}
