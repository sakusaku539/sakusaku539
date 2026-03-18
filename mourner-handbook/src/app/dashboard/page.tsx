"use client";
import { customers, statusConfig, actionTriggers, type StatusType } from "@/lib/data";
import { KPICard } from "@/components/KPICard";
import { CustomerCard } from "@/components/CustomerCard";
import { Activity, Users, CheckCircle, DollarSign } from "lucide-react";

const statuses: StatusType[] = [
  "葬儀進行中",
  "行政手続き期間",
  "香典返し準備期間",
  "四十九日準備期間",
  "相続・お墓検討期間",
  "フォロー完了",
];

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-primary mb-6">ダッシュボード</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KPICard title="今月の施行件数" value="12件" subtext="前月比 +2" icon={<Activity size={20} />} />
        <KPICard title="フォロー対象者数" value="34人" icon={<Users size={20} />} />
        <KPICard title="今月のアクション完了率" value="67%" icon={<CheckCircle size={20} />} />
        <KPICard title="アフター売上（今月）" value="¥482,000" icon={<DollarSign size={20} />} />
      </div>

      {/* Kanban Pipeline */}
      <h2 className="text-lg font-bold text-gray-800 mb-3">ステータス別パイプライン</h2>
      <div className="flex gap-4 overflow-x-auto pb-4 mb-8">
        {statuses.map((status) => {
          const config = statusConfig[status];
          const statusCustomers = customers.filter((c) => c.status === status);
          return (
            <div key={status} className="min-w-[220px] flex-shrink-0">
              <div className={`rounded-t-lg px-3 py-2 border ${config.bgColor}`}>
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-bold ${config.color}`}>{status}</span>
                  <span className={`text-xs ${config.color}`}>{statusCustomers.length}</span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{config.description}</p>
              </div>
              <div className="bg-gray-50 rounded-b-lg border border-t-0 border-gray-200 p-2 min-h-[120px]">
                {statusCustomers.length === 0 ? (
                  <p className="text-xs text-gray-400 text-center py-4">該当なし</p>
                ) : (
                  statusCustomers.map((c) => <CustomerCard key={c.id} customer={c} />)
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Triggers */}
      <h2 className="text-lg font-bold text-gray-800 mb-3">アクショントリガー</h2>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm divide-y divide-gray-100">
        {actionTriggers.map((trigger, i) => (
          <div key={i} className="px-4 py-3 flex items-start gap-3">
            <span className="text-lg">{trigger.icon}</span>
            <div>
              <p className="text-sm text-gray-800">
                <span className="font-medium">{trigger.customer}</span>さんが{trigger.message}
              </p>
              <p className="text-xs text-accent mt-0.5">→ {trigger.action}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
