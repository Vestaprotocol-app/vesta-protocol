"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import VMark from "@/components/mark/VMark";
import StatusDot from "@/components/ui/StatusDot";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { key: "overview",     label: "Overview",    href: "/app" },
  { key: "holdings",     label: "Holdings",    href: "/app/wallet" },
  { key: "budget",       label: "Budget",      href: "/app/budget" },
  { key: "transfers",    label: "Transfers",   href: "/app/transfer" },
  { key: "yield",        label: "Yield",       href: "/app/yield" },
  { key: "permissions",  label: "Permissions", href: "/app/permissions" },
  { key: "audit",        label: "Audit Log",   href: "/app/audit" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { isConnected, address } = useAccount();
  const pathname = usePathname();

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-bg flex flex-col items-center justify-center gap-8 px-6">
        <div className="flex items-center gap-3 mb-4">
          <VMark size={48} />
        </div>
        <div className="text-center max-w-md">
          <h1 className="font-syne font-800 text-3xl text-text mb-3">
            Connect your wallet.
          </h1>
          <p className="text-sm font-mono text-muted mb-8">
            The Vesta dashboard requires a connected wallet. Connect to manage your agent treasury.
          </p>
          <ConnectButton label="Connect Wallet" />
        </div>
        <Link
          href="/"
          className="text-2xs font-mono tracking-widest uppercase text-muted hover:text-text transition-colors mt-8"
        >
          Back to Protocol
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg flex pt-16">
      {/* Left Sidebar */}
      <aside className="hidden md:flex flex-col w-[220px] border-r border-border bg-bg2 fixed left-0 top-16 bottom-0 overflow-y-auto z-40">
        <div className="flex flex-col gap-1 p-4 flex-1">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/app"
                ? pathname === "/app"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  "flex items-center px-3 py-2 text-2xs font-mono tracking-widest uppercase transition-colors border-l-2",
                  isActive
                    ? "text-gold bg-dim border-gold"
                    : "text-muted hover:text-text hover:bg-bg3 border-transparent"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-border">
          <StatusDot status="live" pulse label="Base Sepolia" />
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 md:ml-[220px] overflow-y-auto">
        {children}
      </main>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-bg2 border-t border-border z-50 flex">
        {NAV_ITEMS.slice(0, 5).map((item) => {
          const isActive =
            item.href === "/app"
              ? pathname === "/app"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.key}
              href={item.href}
              className={cn(
                "flex-1 py-3 text-center text-2xs font-mono tracking-wider uppercase",
                isActive ? "text-gold" : "text-muted"
              )}
            >
              {item.label.slice(0, 4)}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
