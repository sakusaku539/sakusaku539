"use client";
import { statusConfig, type StatusType } from "@/lib/data";

export function StatusBadge({ status }: { status: StatusType }) {
  const config = statusConfig[status];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.bgColor} ${config.color}`}>
      {status}
    </span>
  );
}
