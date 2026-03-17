"use client";

import React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  children: React.ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-gold text-bg font-mono font-400 hover:bg-gold-hi border border-gold hover:border-gold-hi transition-colors",
  ghost:
    "bg-transparent text-gold border border-gold hover:bg-dim transition-colors font-mono",
  outline:
    "bg-transparent text-text border border-border hover:border-muted hover:text-text transition-colors font-mono",
  danger:
    "bg-red text-text border border-red hover:opacity-80 transition-colors font-mono",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-3 py-1.5 text-xs tracking-wider",
  md: "px-5 py-2.5 text-xs tracking-widest uppercase",
  lg: "px-8 py-3.5 text-sm tracking-widest uppercase",
};

export default function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-none",
        variantClasses[variant],
        sizeClasses[size],
        (disabled || loading) && "opacity-40 cursor-not-allowed",
        className
      )}
      {...props}
    >
      {loading && (
        <span className="inline-block w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
}
