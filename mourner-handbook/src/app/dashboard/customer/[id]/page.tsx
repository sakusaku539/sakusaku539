"use client";
import { use } from "react";
import Link from "next/link";
import { customers } from "@/lib/data";
import { StatusBadge } from "@/components/StatusBadge";
import { HandbookBadge } from "@/components/HandbookBadge";
import { useToast } from "@/components/Toast";
import { ArrowLeft, Clock, MessageSquare, CheckCircle, Settings, ArrowRight } from "lucide-react";

const urgencyIcon: Record<string, string> = { red: "🔴", yellow: "🟡", green: "🟢" };

export default function CustomerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { showToast } = useToast();
  const customer = customers.find((c) => c.id === parseInt(id));

  if (!customer) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">顧客が見つかりません</p>
        <Link href="/dashboard" className="text-accent hover:underline mt-2 inline-block">ダッシュボードに戻る</Link>
      </div>
    );
  }

  return (
    <div>
      <Link href="/dashboard" className="inline-flex items-center gap-1 text-sm text-accent hover:underline mb-4">
        <ArrowLeft size={14} /> ダッシュボードに戻る
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Profile */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <h2 className="text-xl font-bold text-primary mb-1">{customer.mournerName}</h2>
            <p className="text-sm text-gray-500 mb-4">{customer.mournerAge}歳・{customer.mournerGender}</p>

            <div className="space-y-3 text-sm">
              <div>
                <span className="text-gray-500">故人名：</span>
                <span className="font-medium">{customer.deceasedName}（享年{customer.deceasedAge}歳）</span>
              </div>
              <div>
                <span className="text-gray-500">続柄：</span>
                <span>{customer.relation}</span>
              </div>
              <div>
                <span className="text-gray-500">葬儀日：</span>
                <span>{customer.funeralDate}（{customer.daysSinceFuneral}日前）</span>
              </div>
              <div>
                <span className="text-gray-500">葬儀形式：</span>
                <span>{customer.funeralType}{customer.attendees ? `（参列者${customer.attendees}名）` : ""}</span>
              </div>
              <div>
                <span className="text-gray-500">葬儀費用：</span>
                <span className="font-medium font-[Inter]">¥{customer.funeralCost.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-gray-500">ステータス：</span>
                <StatusBadge status={customer.status} />
              </div>
              <div>
                <span className="text-gray-500">喪主手帳：</span>
                <HandbookBadge status={customer.handbookStatus} />
              </div>
              {customer.mutualAid && (
                <div>
                  <span className="text-gray-500">互助会：</span>
                  <span>{customer.mutualAid.name} 会員番号 {customer.mutualAid.number}（紐づけ済み）</span>
                </div>
              )}
            </div>

            {/* Family */}
            {customer.family.length > 0 && (
              <div className="mt-5 pt-4 border-t border-gray-100">
                <h3 className="text-sm font-bold text-gray-700 mb-2">家族構成</h3>
                <ul className="space-y-1.5">
                  {customer.family.map((f) => (
                    <li key={f.name} className="text-sm flex items-center justify-between">
                      <span>{f.name}（{f.relation}・{f.age}歳）</span>
                      <span className={`text-xs px-1.5 py-0.5 rounded ${f.mutualAidMember ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                        {f.mutualAidMember ? "互助会加入" : "互助会未加入"}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Right: Timeline + Actions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Timeline */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <h3 className="text-lg font-bold text-gray-800 mb-4">タイムライン</h3>
            <div className="space-y-0">
              {customer.timeline.map((event, i) => (
                <div key={i} className="flex gap-3 pb-4 relative">
                  <div className="flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full mt-1 flex-shrink-0 ${
                      event.source === "喪主手帳データ" ? "bg-accent" : event.source === "システム" ? "bg-gray-400" : "bg-primary"
                    }`} />
                    {i < customer.timeline.length - 1 && (
                      <div className="w-0.5 bg-gray-200 flex-1 mt-1" />
                    )}
                  </div>
                  <div className="pb-2">
                    <p className="text-xs text-gray-400 mb-0.5">{event.date}</p>
                    <p className="text-sm text-gray-700">{event.description}</p>
                    {event.source && (
                      <span className="text-xs text-gray-400">（{event.source}）</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Actions */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <h3 className="text-lg font-bold text-gray-800 mb-4">推奨アクション</h3>
            <div className="space-y-3">
              {customer.recommendedActions.map((action, i) => (
                <div key={i} className="flex items-center justify-between border border-gray-100 rounded-lg p-3 hover:bg-gray-50">
                  <div className="flex items-center gap-2">
                    <span>{urgencyIcon[action.urgency] || "⚪"}</span>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{action.label}</p>
                      {action.timing && (
                        <p className="text-xs text-gray-500">
                          {action.reason ? `理由：${action.reason}` : `推奨時期：${action.timing}`}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => showToast(`デモ：「${action.label}」が実行されました`)}
                    className="px-3 py-1.5 text-xs font-medium text-white bg-accent hover:bg-accent/90 rounded-md transition-colors"
                  >
                    {action.buttonLabel}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
