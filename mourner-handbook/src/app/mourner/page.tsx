"use client";
import Link from "next/link";

export default function MournerHomePage() {
  const completed = 8;
  const total = 23;
  const percent = Math.round((completed / total) * 100);

  return (
    <div className="px-5 py-4">
      {/* Header */}
      <div className="bg-[#1E3A5F] -mx-5 -mt-4 px-5 pt-4 pb-6 rounded-b-2xl">
        <p className="text-white/70 text-xs mb-1">もしゅてちょう</p>
        <h1 className="text-white text-lg font-bold">田中花子さん</h1>
      </div>

      {/* Progress Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 -mt-3 mb-4">
        <div className="flex items-center gap-5">
          {/* Progress Ring */}
          <div className="relative w-20 h-20 flex-shrink-0">
            <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="34" fill="none" stroke="#e5e7eb" strokeWidth="7" />
              <circle
                cx="40" cy="40" r="34" fill="none" stroke="#4A8FB8" strokeWidth="7"
                strokeDasharray={`${2 * Math.PI * 34}`}
                strokeDashoffset={`${2 * Math.PI * 34 * (1 - percent / 100)}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold text-[#1E3A5F] font-[Inter]">{percent}%</span>
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-500">完了した手続き</p>
            <p className="text-2xl font-bold text-[#1E3A5F] font-[Inter]">{completed}<span className="text-sm text-gray-400">/{total}</span></p>
          </div>
        </div>
      </div>

      {/* Next Actions */}
      <h2 className="text-sm font-bold text-gray-700 mb-2">次にやるべきこと</h2>
      <div className="space-y-2 mb-5">
        <div className="bg-white rounded-lg border-l-4 border-red-500 p-3 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-red-500 text-xs font-bold">🔴</span>
            <div>
              <p className="text-sm font-medium text-gray-800">健康保険資格喪失届</p>
              <p className="text-xs text-red-500">期限：あと3日</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg border-l-4 border-yellow-500 p-3 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-yellow-500 text-xs font-bold">🟡</span>
            <div>
              <p className="text-sm font-medium text-gray-800">香典帳の整理</p>
              <p className="text-xs text-yellow-600">推奨：今週中</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg border-l-4 border-green-500 p-3 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-green-500 text-xs font-bold">🟢</span>
            <div>
              <p className="text-sm font-medium text-gray-800">葬祭費の申請</p>
              <p className="text-xs text-green-600">期限：2年以内</p>
            </div>
          </div>
        </div>
      </div>

      {/* Notice Card */}
      <Link href="/mourner/checklist">
        <div className="bg-[#1E3A5F] text-white rounded-xl p-4 shadow-md">
          <p className="text-sm font-medium">四十九日まであと17日です。</p>
          <p className="text-xs text-blue-200 mt-1">準備のチェックリストを見る →</p>
        </div>
      </Link>
    </div>
  );
}
