"use client";
import { useState } from "react";
import Link from "next/link";
import { customers, type StatusType } from "@/lib/data";
import { StatusBadge } from "@/components/StatusBadge";
import { HandbookBadge } from "@/components/HandbookBadge";
import { UrgencyDot } from "@/components/UrgencyDot";
import { Search } from "lucide-react";

const allStatuses: StatusType[] = [
  "葬儀進行中", "行政手続き期間", "香典返し準備期間",
  "四十九日準備期間", "相続・お墓検討期間", "フォロー完了",
];

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [handbookFilter, setHandbookFilter] = useState<string>("all");

  const filtered = customers.filter((c) => {
    if (search && !c.mournerName.includes(search) && !c.deceasedName.includes(search)) return false;
    if (statusFilter !== "all" && c.status !== statusFilter) return false;
    if (handbookFilter !== "all" && c.handbookStatus !== handbookFilter) return false;
    return true;
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary mb-6">顧客一覧</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="喪主名・故人名で検索"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
        >
          <option value="all">全ステータス</option>
          {allStatuses.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select
          value={handbookFilter}
          onChange={(e) => setHandbookFilter(e.target.value)}
          className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
        >
          <option value="all">喪主手帳：すべて</option>
          <option value="利用中">利用中</option>
          <option value="未利用">未利用</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 font-medium text-gray-600">喪主名</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">故人名</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">葬儀日</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">経過日数</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">ステータス</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">喪主手帳</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">次のアクション</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">緊急度</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <Link href={`/dashboard/customer/${c.id}`} className="text-accent hover:underline font-medium">
                    {c.mournerName}
                  </Link>
                </td>
                <td className="px-4 py-3 text-gray-600">故 {c.deceasedName}</td>
                <td className="px-4 py-3 text-gray-600">{c.funeralDate}</td>
                <td className="px-4 py-3 text-gray-600">{c.daysSinceFuneral}日</td>
                <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                <td className="px-4 py-3"><HandbookBadge status={c.handbookStatus} /></td>
                <td className="px-4 py-3 text-gray-600">{c.nextAction}</td>
                <td className="px-4 py-3"><UrgencyDot urgency={c.urgency} showLabel /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-8 text-gray-400 text-sm">該当する顧客がいません</div>
        )}
      </div>
    </div>
  );
}
