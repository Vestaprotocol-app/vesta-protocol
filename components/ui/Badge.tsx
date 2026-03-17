import React from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "gold" | "green" | "red" | "muted" | "outline";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  gold:    "bg-dim text-gold border border-gold-dim",
  green:   "bg-green/20 text-green border border-green",
  red:     "bg-red/20 text-red border border-red",
  muted:   "bg-border text-muted border border-border",
  outline: "bg-transparent text-text border border-border",
};

export default function Badge({ variant = "muted", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 text-2xs font-mono tracking-widest uppercase",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
