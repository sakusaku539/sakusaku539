"use client";
import { useState } from "react";
import { checklistData } from "@/lib/data";
import { ChevronDown, ChevronRight, Check, AlertCircle } from "lucide-react";

export default function ChecklistPage() {
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>(
    Object.fromEntries(checklistData.map((c) => [c.name, true]))
  );
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const toggleCategory = (name: string) => {
    setOpenCategories((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div className="px-5 py-4">
      <h1 className="text-lg font-bold text-[#1E3A5F] mb-4">チェックリスト</h1>

      <div className="space-y-3">
        {checklistData.map((category) => (
          <div key={category.name} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <button
              onClick={() => toggleCategory(category.name)}
              className="w-full flex items-center justify-between px-4 py-3 text-left"
            >
              <span className="text-sm font-bold text-gray-700">{category.name}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">
                  {category.items.filter((i) => i.completed).length}/{category.items.length}
                </span>
                {openCategories[category.name] ? <ChevronDown size={16} className="text-gray-400" /> : <ChevronRight size={16} className="text-gray-400" />}
              </div>
            </button>

            {openCategories[category.name] && (
              <div className="border-t border-gray-100">
                {category.items.map((item) => (
                  <div key={item.id}>
                    <button
                      onClick={() => setSelectedItem(selectedItem === item.id ? null : item.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors ${
                        item.daysLeft && item.daysLeft <= 3 && !item.completed ? "bg-red-50" : ""
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        item.completed ? "bg-[#4A8FB8] border-[#4A8FB8]" : "border-gray-300"
                      }`}>
                        {item.completed && <Check size={12} className="text-white" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm ${item.completed ? "text-gray-400 line-through" : "text-gray-800"}`}>
                          {item.label}
                        </p>
                        {item.completed && item.completedDate && (
                          <p className="text-xs text-gray-400">完了：{item.completedDate}</p>
                        )}
                        {!item.completed && item.deadline && (
                          <p className={`text-xs ${item.daysLeft && item.daysLeft <= 3 ? "text-red-500 font-medium" : "text-gray-400"}`}>
                            {item.daysLeft && item.daysLeft <= 3 && <AlertCircle size={10} className="inline mr-1" />}
                            期限：{item.deadline}{item.daysLeft ? `・残り${item.daysLeft}日` : ""}
                          </p>
                        )}
                      </div>
                    </button>

                    {/* Detail Panel */}
                    {selectedItem === item.id && !item.completed && (
                      <div className="px-4 pb-4 bg-gray-50 border-t border-gray-100">
                        <div className="pt-3 space-y-2">
                          <p className="text-xs text-gray-600 leading-relaxed">
                            {item.label}の手続きです。必要書類を揃えて届出先に提出してください。不明点がある場合はAIチャットでご質問いただけます。
                          </p>
                          <div>
                            <p className="text-xs font-medium text-gray-500 mb-1">必要書類</p>
                            <ul className="text-xs text-gray-600 space-y-0.5 list-disc list-inside">
                              <li>届出書（窓口で取得）</li>
                              <li>死亡診断書のコピー</li>
                              <li>届出人の本人確認書類</li>
                            </ul>
                          </div>
                          <div>
                            <p className="text-xs font-medium text-gray-500 mb-1">届出先</p>
                            <p className="text-xs text-gray-600">〇〇市役所 市民課 2F</p>
                          </div>
                          <button className="w-full mt-2 py-2 text-sm font-medium text-white bg-[#4A8FB8] rounded-lg hover:bg-[#3d7a9e] transition-colors">
                            完了にする
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
