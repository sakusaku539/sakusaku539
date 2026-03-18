"use client";
import type { Urgency } from "@/lib/data";

const urgencyColors: Record<Urgency, string> = {
  red: "bg-red-500",
  yellow: "bg-yellow-500",
  green: "bg-green-500",
};

const urgencyLabels: Record<Urgency, string> = {
  red: "期限切れ",
  yellow: "今週中",
  green: "余裕あり",
};

export function UrgencyDot({ urgency, showLabel = false }: { urgency: Urgency; showLabel?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`w-2.5 h-2.5 rounded-full ${urgencyColors[urgency]}`} />
      {showLabel && <span className="text-xs text-gray-600">{urgencyLabels[urgency]}</span>}
    </span>
  );
}
