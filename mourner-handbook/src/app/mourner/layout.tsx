"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, CheckSquare, MessageCircle, Bell } from "lucide-react";

const tabs = [
  { href: "/mourner", label: "ホーム", icon: Home },
  { href: "/mourner/checklist", label: "チェックリスト", icon: CheckSquare },
  { href: "/mourner/chat", label: "AIチャット", icon: MessageCircle },
  { href: "/mourner/notifications", label: "お知らせ", icon: Bell },
];

export default function MournerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-gray-200 flex items-start justify-center py-8">
      {/* iPhone Frame */}
      <div className="w-[390px] min-h-[844px] bg-white rounded-[40px] shadow-2xl overflow-hidden border-[8px] border-gray-800 relative flex flex-col">
        {/* Notch */}
        <div className="h-12 bg-[#1E3A5F] flex items-end justify-center pb-1 relative">
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full" />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto bg-[#F8FAFB]">
          {children}
        </div>

        {/* Tab Navigation */}
        <div className="bg-white border-t border-gray-200 px-2 pb-4 pt-2">
          <div className="flex justify-around">
            {tabs.map((tab) => {
              const isActive = pathname === tab.href;
              const Icon = tab.icon;
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className={`flex flex-col items-center gap-0.5 px-3 py-1 ${
                    isActive ? "text-[#1E3A5F]" : "text-gray-400"
                  }`}
                >
                  <Icon size={20} />
                  <span className="text-[10px] font-medium">{tab.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Back to landing */}
      <div className="fixed top-4 left-4">
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-800 bg-white px-3 py-1.5 rounded-lg shadow border border-gray-200">
          ← トップに戻る
        </Link>
      </div>
    </div>
  );
}
