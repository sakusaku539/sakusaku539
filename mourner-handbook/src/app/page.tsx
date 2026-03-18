import Link from "next/link";
import { LayoutDashboard, BookOpen, ArrowRightLeft } from "lucide-react";

const cards = [
  {
    href: "/dashboard",
    icon: <LayoutDashboard size={32} />,
    title: "顧客ステータスハブ",
    subtitle: "葬儀社向けダッシュボード",
    description: "葬儀後の顧客ステータスを一元管理。フォロー対象・アクションを可視化します。",
    color: "bg-primary",
  },
  {
    href: "/mourner",
    icon: <BookOpen size={32} />,
    title: "喪主手帳",
    subtitle: "喪主向けLINE風UI",
    description: "やるべき手続きをチェックリストで管理。AIチャットで疑問を即解決。",
    color: "bg-accent",
  },
  {
    href: "/referrals",
    icon: <ArrowRightLeft size={32} />,
    title: "送客管理画面",
    subtitle: "送客先の士業・業者向け",
    description: "提携先への送客状況・成約率・手数料をリアルタイムに把握できます。",
    color: "bg-secondary",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg">
      {/* Hero */}
      <div className="bg-primary text-white">
        <div className="max-w-5xl mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl font-bold mb-4 tracking-tight">もしゅてちょう</h1>
          <p className="text-lg text-blue-200 mb-2">葬儀後の顧客データ空白を埋める、接続型ステータス管理基盤</p>
          <p className="text-sm text-blue-300">インタラクティブモック — ダミーデータ固定のプロトタイプです</p>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-5xl mx-auto px-6 -mt-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <Link key={card.href} href={card.href}>
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all cursor-pointer overflow-hidden h-full">
                <div className={`${card.color} text-white p-6 flex items-center gap-3`}>
                  {card.icon}
                  <div>
                    <h2 className="text-lg font-bold">{card.title}</h2>
                    <p className="text-sm text-white/80">{card.subtitle}</p>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-sm text-gray-600 leading-relaxed">{card.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-5xl mx-auto px-6 py-16 text-center">
        <p className="text-xs text-gray-400">© 2026 もしゅてちょう — デモ版</p>
      </div>
    </div>
  );
}
