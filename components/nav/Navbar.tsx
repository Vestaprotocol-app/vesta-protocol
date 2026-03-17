"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import VMark from "@/components/mark/VMark";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-bg">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <VMark size={28} />
          <span className="font-syne font-800 text-base tracking-widest uppercase text-text group-hover:text-gold transition-colors">
            Vesta
          </span>
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/#features"
            className="text-xs font-mono tracking-widest uppercase text-muted hover:text-text transition-colors"
          >
            Protocol
          </Link>
          <Link
            href="/#token"
            className="text-xs font-mono tracking-widest uppercase text-muted hover:text-text transition-colors"
          >
            Token
          </Link>
          <Link
            href="/skill.md"
            className="text-xs font-mono tracking-widest uppercase text-muted hover:text-text transition-colors"
            target="_blank"
          >
            Skill
          </Link>
        </div>

        {/* Wallet connect */}
        <div>
          <ConnectButton
            accountStatus="address"
            chainStatus="icon"
            showBalance={false}
          />
        </div>
      </div>
    </nav>
  );
}
