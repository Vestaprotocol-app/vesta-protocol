import React from "react";
import { cn } from "@/lib/utils";

interface StatProps {
  label: string;
  value: string;
  sub?: string;
  gold?: boolean;
  className?: string;
}

export default function Stat({ label, value, sub, gold = false, className }: StatProps) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <span className="text-2xs font-mono tracking-widest uppercase text-muted">
        {label}
      </span>
      <span
        className={cn(
          "font-syne font-700 text-xl leading-none",
          gold ? "text-gold" : "text-text"
        )}
      >
        {value}
      </span>
      {sub && (
        <span className="text-2xs font-mono text-muted">{sub}</span>
      )}
    </div>
  );
}
