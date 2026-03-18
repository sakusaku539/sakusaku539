"use client";
import type { HandbookStatus } from "@/lib/data";

export function HandbookBadge({ status }: { status: HandbookStatus }) {
  const isActive = status === "利用中";
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
        isActive ? "bg-teal-100 text-teal-700" : "bg-gray-100 text-gray-500"
      }`}
    >
      {isActive ? "📱 利用中" : "未利用"}
    </span>
  );
}
