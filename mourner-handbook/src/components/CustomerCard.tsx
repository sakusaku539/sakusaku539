"use client";
import Link from "next/link";
import type { Customer } from "@/lib/data";
import { HandbookBadge } from "./HandbookBadge";
import { UrgencyDot } from "./UrgencyDot";

export function CustomerCard({ customer }: { customer: Customer }) {
  return (
    <Link href={`/dashboard/customer/${customer.id}`}>
      <div className="bg-white rounded-lg border border-gray-200 p-3 shadow-sm hover:shadow-md transition-shadow cursor-pointer mb-2">
        <div className="flex items-center justify-between mb-1">
          <span className="font-medium text-sm text-gray-900">{customer.mournerName}</span>
          <HandbookBadge status={customer.handbookStatus} />
        </div>
        <p className="text-xs text-gray-500 mb-2">故 {customer.deceasedName}</p>
        <p className="text-xs text-gray-400 mb-2">{customer.daysSinceFuneral}日経過</p>
        <div className="flex items-center gap-1.5">
          <UrgencyDot urgency={customer.urgency} />
          <span className="text-xs text-gray-600 truncate">{customer.nextAction}</span>
        </div>
      </div>
    </Link>
  );
}
