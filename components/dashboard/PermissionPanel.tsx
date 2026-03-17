"use client";

import React from "react";
import { Permission } from "@/types";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface PermissionPanelProps {
  permissions: Permission[];
  onRevoke?: (id: string) => void;
  compact?: boolean;
}

const statusVariant: Record<Permission["status"], "green" | "gold" | "red"> = {
  allow: "green",
  limit: "gold",
  deny:  "red",
};

export default function PermissionPanel({
  permissions,
  onRevoke,
  compact = false,
}: PermissionPanelProps) {
  if (permissions.length === 0) {
    return (
      <div className="py-6 text-center text-muted text-xs font-mono tracking-wide">
        No permission rules defined.
      </div>
    );
  }

  return (
    <div className="flex flex-col divide-y divide-border">
      {permissions.map((p) => (
        <div
          key={p.id}
          className={cn(
            "flex items-center justify-between py-3 px-1",
            compact && "py-2"
          )}
        >
          <div className="flex flex-col gap-1">
            <span className="text-xs font-mono text-text uppercase tracking-wider">
              {p.action}
            </span>
            <span className="text-2xs font-mono text-muted">{p.value}</span>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant={statusVariant[p.status]}>{p.status}</Badge>
            {onRevoke && !compact && (
              <button
                onClick={() => onRevoke(p.id)}
                className="text-2xs font-mono text-muted hover:text-red transition-colors tracking-wider uppercase"
              >
                Revoke
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
