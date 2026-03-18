"use client";
import { referrals } from "@/lib/data";
import { KPICard } from "@/components/KPICard";
import { ArrowRightLeft, CheckCircle, TrendingUp, DollarSign } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const chartData = [
  { name: "相続", value: 90000, count: 2 },
  { name: "お墓", value: 0, count: 1 },
  { name: "返礼品", value: 30000, count: 1 },
  { name: "仏壇", value: 0, count: 0 },
  { name: "法要", value: 0, count: 1 },
];

const statusColors: Record<string, string> = {
  "相談予約済み": "bg-blue-100 text-blue-700",
  "成約": "bg-green-100 text-green-700",
  "見学予約済み": "bg-yellow-100 text-yellow-700",
  "注文完了": "bg-purple-100 text-purple-700",
};

export default function ReferralsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-primary mb-6">送客管理</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KPICard title="今月の送客件数" value="5件" icon={<ArrowRightLeft size={20} />} />
        <KPICard title="成約件数" value="2件" icon={<CheckCircle size={20} />} />
        <KPICard title="成約率" value="40%" icon={<TrendingUp size={20} />} />
        <KPICard title="送客手数料（今月）" value="¥120,000" icon={<DollarSign size={20} />} />
      </div>

      {/* Pipeline Table */}
      <h2 className="text-lg font-bold text-gray-800 mb-3">送客パイプライン</h2>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-8">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 font-medium text-gray-600">喪主名</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">送客先</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">カテゴリ</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">ステータス</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">送客日</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">手数料</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {referrals.map((r, i) => (
              <tr key={i} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-medium text-gray-800">{r.mournerName}</td>
                <td className="px-4 py-3 text-gray-600">{r.referralTarget}</td>
                <td className="px-4 py-3 text-gray-600">{r.category}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[r.status] || "bg-gray-100 text-gray-600"}`}>
                    {r.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-600">{r.referralDate}</td>
                <td className="px-4 py-3 font-medium font-[Inter] text-gray-800">
                  {r.fee ? `¥${r.fee.toLocaleString()}` : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Category Chart */}
      <h2 className="text-lg font-bold text-gray-800 mb-3">送客カテゴリ別集計</h2>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `¥${(v / 1000).toFixed(0)}k`} />
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              <Tooltip formatter={(value: any) => [`¥${Number(value).toLocaleString()}`, "手数料"]} />
              <Bar dataKey="value" fill="#4A8FB8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-4">
          {chartData.map((d) => (
            <div key={d.name} className="text-center p-2 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-500">{d.name}</p>
              <p className="text-sm font-bold font-[Inter] text-gray-800">{d.count}件</p>
              <p className="text-xs text-gray-400 font-[Inter]">
                {d.value > 0 ? `¥${d.value.toLocaleString()}` : "進行中"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
