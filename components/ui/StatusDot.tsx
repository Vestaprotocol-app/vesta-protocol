import React from "react";
import { cn } from "@/lib/utils";

type Status = "live" | "pending" | "error" | "inactive";

const colorMap: Record<Status, string> = {
  live:     "bg-green",
  pending:  "bg-gold",
  error:    "bg-red",
  inactive: "bg-muted",
};

interface StatusDotProps {
  status?: Status;
  pulse?: boolean;
  label?: string;
  className?: string;
}

export default function StatusDot({
  status = "live",
  pulse = false,
  label,
  className,
}: StatusDotProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="relative flex h-2 w-2">
        {pulse && (
          <span
            className={cn(
              "animate-ping absolute inline-flex h-full w-full rounded-full opacity-50",
              colorMap[status]
            )}
          />
        )}
        <span
          className={cn(
            "relative inline-flex rounded-full h-2 w-2",
            colorMap[status]
          )}
        />
      </span>
      {label && (
        <span className="text-2xs font-mono tracking-widest uppercase text-muted">
          {label}
        </span>
      )}
    </span>
  );
}
