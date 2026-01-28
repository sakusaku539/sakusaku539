import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Building2,
  MapPin,
  Users,
  Calendar,
  ExternalLink,
  Heart,
  Share2,
  ChevronLeft,
  TrendingUp,
  Wallet,
  Target,
  FileText,
  MessageSquare,
  Star,
  CheckCircle,
  AlertCircle,
  Briefcase,
  Award,
  Clock
} from 'lucide-react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { companies } from '../data/companies';

const tabs = [
  { id: 'overview', label: '概要', icon: Building2 },
  { id: 'growth', label: '成長データ', icon: TrendingUp },
  { id: 'valuation', label: '企業価値分析', icon: Wallet },
  { id: 'cases', label: '事例・実績', icon: Target },
  { id: 'hiring', label: '採用情報', icon: FileText },
  { id: 'reviews', label: '口コミ・評判', icon: MessageSquare },
];

function TabContent({ company, activeTab }) {
  switch (activeTab) {
    case 'overview':
      return <OverviewTab company={company} />;
    case 'growth':
      return <GrowthTab company={company} />;
    case 'valuation':
      return <ValuationTab company={company} />;
    case 'cases':
      return <CasesTab company={company} />;
    case 'hiring':
      return <HiringTab company={company} />;
    case 'reviews':
      return <ReviewsTab company={company} />;
    default:
      return <OverviewTab company={company} />;
  }
}

function OverviewTab({ company }) {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
        <h3 className="text-white font-semibold mb-4">企業基本情報</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 text-gray-300">
            <Calendar className="w-5 h-5 text-gray-500" />
            <span className="text-gray-500">設立年:</span>
            <span>{company.founded}年</span>
          </div>
          <div className="flex items-center gap-3 text-gray-300">
            <MapPin className="w-5 h-5 text-gray-500" />
            <span className="text-gray-500">本社所在地:</span>
            <span>{company.headquarters}</span>
          </div>
          <div className="flex items-center gap-3 text-gray-300">
            <Users className="w-5 h-5 text-gray-500" />
            <span className="text-gray-500">代表者:</span>
            <span>{company.ceo}</span>
          </div>
          <div className="flex items-center gap-3 text-gray-300">
            <Wallet className="w-5 h-5 text-gray-500" />
            <span className="text-gray-500">資本金:</span>
            <span>{company.capital}</span>
          </div>
        </div>
      </div>

      <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
        <h3 className="text-white font-semibold mb-4">ミッション・ビジョン</h3>
        <div className="space-y-4">
          <div>
            <p className="text-emerald-400 text-sm font-medium mb-1">Mission</p>
            <p className="text-white text-lg">{company.mission}</p>
          </div>
          <div>
            <p className="text-emerald-400 text-sm font-medium mb-1">Vision</p>
            <p className="text-white text-lg">{company.vision}</p>
          </div>
        </div>
      </div>

      <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
        <h3 className="text-white font-semibold mb-4">事業内容</h3>
        <p className="text-gray-300 leading-relaxed">{company.description}</p>
      </div>

      <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
        <h3 className="text-white font-semibold mb-4">企業カルチャー</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="text-gray-500 text-sm mb-1">働き方</p>
            <p className="text-white">{company.culture.workStyle}</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm mb-1">平均年齢</p>
            <p className="text-white">{company.culture.averageAge}歳</p>
          </div>
          <div className="md:col-span-2">
            <p className="text-gray-500 text-sm mb-2">福利厚生</p>
            <div className="flex flex-wrap gap-2">
              {company.culture.benefits.map((benefit, i) => (
                <span key={i} className="px-3 py-1 bg-navy-700 text-gray-300 rounded-full text-sm">
                  {benefit}
                </span>
              ))}
            </div>
          </div>
          <div className="md:col-span-2">
            <p className="text-gray-500 text-sm mb-1">雰囲気</p>
            <p className="text-gray-300">{company.culture.atmosphere}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function GrowthTab({ company }) {
  const employeeData = company.employees.history.map(h => ({
    year: h.year.toString(),
    count: h.count
  }));

  const revenueData = company.financials.revenue.map(r => ({
    year: r.year.toString(),
    amount: parseFloat(r.amount.replace(/[^0-9.]/g, ''))
  }));

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold">従業員数推移</h3>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>データソース:</span>
            {company.employees.sources.map((source, i) => (
              <span key={i} className="px-2 py-0.5 bg-navy-700 rounded">{source}</span>
            ))}
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={employeeData}>
              <defs>
                <linearGradient id="colorEmployees" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="year" stroke="#64748B" />
              <YAxis stroke="#64748B" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1E293B', border: '1px solid #334155', borderRadius: '8px' }}
                labelStyle={{ color: '#fff' }}
                itemStyle={{ color: '#10B981' }}
              />
              <Area type="monotone" dataKey="count" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorEmployees)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-gray-400">直近3年の成長率</span>
          <span className="text-emerald-400 font-semibold">
            +{Math.round(((company.employees.current - employeeData[0].count) / employeeData[0].count) * 100)}%
          </span>
        </div>
      </div>

      <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
        <h3 className="text-white font-semibold mb-4">資金調達履歴</h3>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-navy-700" />
          <div className="space-y-6">
            {company.funding.rounds.map((round, index) => (
              <div key={index} className="relative pl-10">
                <div className="absolute left-2 w-4 h-4 bg-emerald-500 rounded-full border-4 border-navy-800" />
                <div className="bg-navy-700 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-emerald-400 font-semibold">{round.stage}</span>
                    <span className="text-gray-500 text-sm">{round.date}</span>
                  </div>
                  <p className="text-white text-lg font-bold">{round.amount}</p>
                  <p className="text-gray-400 text-sm mt-1">
                    投資家: {round.investors.join(', ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 pt-4 border-t border-navy-700">
          <div className="flex items-center justify-between">
            <span className="text-gray-400">累計調達額</span>
            <span className="text-white text-xl font-bold">{company.funding.total}</span>
          </div>
        </div>
      </div>

      <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold">売上推移（推定）</h3>
          <span className="text-xs text-gray-500 px-2 py-0.5 bg-navy-700 rounded">
            出典: {company.financials.source}
          </span>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="year" stroke="#64748B" />
              <YAxis stroke="#64748B" unit="億円" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1E293B', border: '1px solid #334155', borderRadius: '8px' }}
                labelStyle={{ color: '#fff' }}
                formatter={(value) => [`${value}億円`, '売上']}
              />
              <Bar dataKey="amount" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-gray-400">前年比成長率</span>
          <span className="text-emerald-400 font-semibold">+{company.financials.growthRate}</span>
        </div>
      </div>
    </div>
  );
}

function ValuationTab({ company }) {
  const radarData = [
    { subject: '成長率', value: 85, fullMark: 100 },
    { subject: '収益性', value: 70, fullMark: 100 },
    { subject: '市場規模', value: 80, fullMark: 100 },
    { subject: '競争優位性', value: 75, fullMark: 100 },
    { subject: '経営チーム', value: 85, fullMark: 100 },
    { subject: '技術力', value: 90, fullMark: 100 },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
        <h3 className="text-white font-semibold mb-4">推定企業価値</h3>
        <div className="text-center py-8">
          <p className="text-5xl font-bold text-emerald-400 mb-2">{company.valuation.estimated}</p>
          <p className="text-gray-400">算出方法: {company.valuation.method}</p>
          <p className="text-gray-500 text-sm mt-1">最終更新: {company.valuation.lastUpdated}</p>
        </div>
      </div>

      <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
        <h3 className="text-white font-semibold mb-4">類似企業との比較</h3>
        <div className="space-y-4">
          {company.valuation.comparables.map((comp, index) => (
            <div key={index} className="flex items-center justify-between py-3 border-b border-navy-700 last:border-0">
              <span className="text-gray-300">{comp.name}</span>
              <span className="text-white font-semibold">{comp.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
        <h3 className="text-white font-semibold mb-4">業界平均との比較</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData}>
              <PolarGrid stroke="#334155" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#94A3B8', fontSize: 12 }} />
              <PolarRadiusAxis stroke="#334155" tick={{ fill: '#64748B' }} />
              <Radar name="企業スコア" dataKey="value" stroke="#10B981" fill="#10B981" fillOpacity={0.3} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
        <h3 className="text-white font-semibold mb-4">決算情報サマリー</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-navy-700 rounded-lg">
            <p className="text-gray-400 text-sm mb-1">直近売上高</p>
            <p className="text-white text-2xl font-bold">
              {company.financials.revenue[company.financials.revenue.length - 1].amount}
            </p>
          </div>
          <div className="text-center p-4 bg-navy-700 rounded-lg">
            <p className="text-gray-400 text-sm mb-1">成長率</p>
            <p className="text-emerald-400 text-2xl font-bold">+{company.financials.growthRate}</p>
          </div>
          <div className="text-center p-4 bg-navy-700 rounded-lg">
            <p className="text-gray-400 text-sm mb-1">累計調達額</p>
            <p className="text-white text-2xl font-bold">{company.funding.total}</p>
          </div>
        </div>
        <p className="text-gray-500 text-xs mt-4 text-center">
          出典: {company.financials.source}
        </p>
      </div>
    </div>
  );
}

function CasesTab({ company }) {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
        <h3 className="text-white font-semibold mb-4">導入事例一覧</h3>
        <div className="space-y-4">
          {company.cases.map((caseItem) => (
            <div key={caseItem.id} className="p-4 bg-navy-700 rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="text-white font-medium">{caseItem.client}</h4>
                  <div className="flex gap-2 mt-1">
                    <span className="px-2 py-0.5 bg-navy-600 text-gray-300 rounded text-xs">
                      {caseItem.industry}
                    </span>
                    <span className="px-2 py-0.5 bg-navy-600 text-gray-300 rounded text-xs">
                      {caseItem.size}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-emerald-400 font-semibold">{caseItem.result}</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">{caseItem.summary}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
        <h3 className="text-white font-semibold mb-4">事例から読み取れる強み</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-400" />
            <span className="text-gray-300">幅広い業界への導入実績</span>
          </div>
          <div className="flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-400" />
            <span className="text-gray-300">定量的な成果を出せるソリューション</span>
          </div>
          <div className="flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-400" />
            <span className="text-gray-300">中小企業から大企業まで対応可能</span>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 rounded-xl p-6 border border-emerald-500/30">
        <div className="flex items-center gap-3 mb-4">
          <Target className="w-6 h-6 text-emerald-400" />
          <h3 className="text-white font-semibold">あなたの経験との相性</h3>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-4xl font-bold text-emerald-400">{company.matchScore}%</div>
          <div className="flex-1">
            <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-1000"
                style={{ width: `${company.matchScore}%` }}
              />
            </div>
          </div>
        </div>
        <p className="text-gray-300 mt-4 text-sm">
          あなたのSaaS営業経験と、この企業の事例には高い親和性があります。
          特に中小企業向けの提案経験が活かせる環境です。
        </p>
      </div>
    </div>
  );
}

function HiringTab({ company }) {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
        <h3 className="text-white font-semibold mb-4">採用デック要約</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="text-emerald-400 text-sm font-medium mb-2">カルチャー</p>
            <p className="text-gray-300">{company.culture.atmosphere}</p>
          </div>
          <div>
            <p className="text-emerald-400 text-sm font-medium mb-2">組織体制</p>
            <p className="text-gray-300">{company.salesInfo.structure}</p>
          </div>
          <div>
            <p className="text-emerald-400 text-sm font-medium mb-2">評価制度</p>
            <p className="text-gray-300">{company.salesInfo.evaluationSystem}</p>
          </div>
          <div>
            <p className="text-emerald-400 text-sm font-medium mb-2">営業組織の特徴</p>
            <p className="text-gray-300">チーム人数: {company.salesInfo.teamSize}</p>
          </div>
        </div>
      </div>

      <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
        <h3 className="text-white font-semibold mb-4">現在募集中のポジション</h3>
        <div className="space-y-4">
          {[
            { title: 'フィールドセールス', level: 'メンバー〜リーダー', count: 2 },
            { title: 'インサイドセールス', level: 'メンバー', count: 2 },
            { title: 'セールスマネージャー', level: 'マネージャー', count: 1 },
          ].map((position, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-navy-700 rounded-lg">
              <div>
                <h4 className="text-white font-medium">{position.title}</h4>
                <p className="text-gray-400 text-sm">{position.level}</p>
              </div>
              <div className="text-right">
                <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-sm">
                  {position.count}名募集中
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
          <h3 className="text-white font-semibold mb-4">想定年収レンジ</h3>
          <div className="text-center py-4">
            <p className="text-4xl font-bold text-emerald-400">{company.salesInfo.salaryRange}</p>
            <p className="text-gray-400 text-sm mt-2">経験・スキルにより変動</p>
          </div>
        </div>

        <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
          <h3 className="text-white font-semibold mb-4">インセンティブ制度</h3>
          <div className="py-4">
            {company.salesInfo.incentive ? (
              <div>
                <div className="flex items-center gap-2 text-emerald-400 mb-2">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">インセンティブあり</span>
                </div>
                <p className="text-gray-300 text-sm">{company.salesInfo.incentiveDetail}</p>
                <p className="text-gray-400 text-sm mt-2">
                  平均達成率: {company.salesInfo.avgAchievementRate}
                </p>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-gray-400">
                <AlertCircle className="w-5 h-5" />
                <span>インセンティブなし（固定給制）</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
        <h3 className="text-white font-semibold mb-4">営業活動の詳細</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <p className="text-gray-500 text-sm mb-1">扱う商材</p>
            <div className="flex gap-2 flex-wrap">
              {company.salesInfo.products.map((product, i) => (
                <span key={i} className="px-2 py-1 bg-navy-700 text-gray-300 rounded text-sm">
                  {product}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-gray-500 text-sm mb-1">ターゲット顧客</p>
            <div className="flex gap-2 flex-wrap">
              {company.salesInfo.targetCustomers.map((target, i) => (
                <span key={i} className="px-2 py-1 bg-navy-700 text-gray-300 rounded text-sm">
                  {target}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-gray-500 text-sm mb-1">セールスサイクル</p>
            <p className="text-white">{company.salesInfo.salesCycle}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReviewsTab({ company }) {
  const reviewCategories = [
    { key: 'quotaPressure', label: 'ノルマの厳しさ', inverse: true },
    { key: 'productEase', label: '商材の売りやすさ' },
    { key: 'incentiveReturn', label: 'インセンティブ還元率' },
    { key: 'workLifeBalance', label: 'ワークライフバランス' },
    { key: 'growthOpportunity', label: '成長機会' },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
        <h3 className="text-white font-semibold mb-4">総合評価</h3>
        <div className="flex items-center gap-6">
          <div className="text-center">
            <p className="text-5xl font-bold text-emerald-400">{company.reviews.overall}</p>
            <div className="flex justify-center mt-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${i < Math.round(company.reviews.overall) ? 'text-yellow-400 fill-current' : 'text-gray-600'}`}
                />
              ))}
            </div>
          </div>
          <div className="flex-1 space-y-2">
            {reviewCategories.map((cat) => (
              <div key={cat.key} className="flex items-center gap-3">
                <span className="text-gray-400 text-sm w-40">{cat.label}</span>
                <div className="flex-1 h-2 bg-navy-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full"
                    style={{ width: `${(company.reviews.categories[cat.key] / 5) * 100}%` }}
                  />
                </div>
                <span className="text-white text-sm w-8">{company.reviews.categories[cat.key]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-5 h-5 text-emerald-400" />
            <h3 className="text-white font-semibold">ポジティブな意見</h3>
          </div>
          <ul className="space-y-3">
            {company.reviews.positive.map((review, index) => (
              <li key={index} className="flex items-start gap-2 text-gray-300">
                <span className="text-emerald-400 mt-1">+</span>
                {review}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5 text-yellow-400" />
            <h3 className="text-white font-semibold">改善の余地がある点</h3>
          </div>
          <ul className="space-y-3">
            {company.reviews.negative.map((review, index) => (
              <li key={index} className="flex items-start gap-2 text-gray-300">
                <span className="text-yellow-400 mt-1">-</span>
                {review}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
        <h3 className="text-white font-semibold mb-4">営業職特有の評価観点</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-navy-700 rounded-lg">
            <p className="text-gray-400 text-sm mb-2">ノルマの厳しさ</p>
            <p className="text-2xl font-bold text-white">{company.reviews.categories.quotaPressure}/5</p>
            <p className="text-gray-500 text-xs mt-1">低いほど緩やか</p>
          </div>
          <div className="text-center p-4 bg-navy-700 rounded-lg">
            <p className="text-gray-400 text-sm mb-2">商材の売りやすさ</p>
            <p className="text-2xl font-bold text-emerald-400">{company.reviews.categories.productEase}/5</p>
            <p className="text-gray-500 text-xs mt-1">高いほど売りやすい</p>
          </div>
          <div className="text-center p-4 bg-navy-700 rounded-lg">
            <p className="text-gray-400 text-sm mb-2">インセンティブ還元率</p>
            <p className="text-2xl font-bold text-white">{company.reviews.categories.incentiveReturn}/5</p>
            <p className="text-gray-500 text-xs mt-1">高いほど還元率が良い</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CompanyDetailPage() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  const [isFavorite, setIsFavorite] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const company = companies.find(c => c.id === parseInt(id));

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
  }, [id]);

  if (!company) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <Building2 className="w-16 h-16 text-gray-600 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-white mb-2">企業が見つかりませんでした</h1>
        <Link to="/companies" className="text-emerald-400 hover:text-emerald-300">
          企業一覧に戻る
        </Link>
      </div>
    );
  }

  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {/* Breadcrumb */}
      <Link
        to="/companies"
        className="inline-flex items-center gap-1 text-gray-400 hover:text-white mb-6 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        企業一覧に戻る
      </Link>

      {/* Company Header */}
      <div className="bg-navy-800 rounded-xl p-6 border border-navy-700 mb-6">
        <div className="flex flex-col md:flex-row md:items-start gap-6">
          <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shrink-0">
            {company.logo}
          </div>
          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">{company.name}</h1>
                <div className="flex flex-wrap gap-2">
                  {company.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-navy-700 text-gray-300 rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`p-3 rounded-xl transition-colors ${
                    isFavorite ? 'bg-red-500/20 text-red-400' : 'bg-navy-700 text-gray-400 hover:text-red-400'
                  }`}
                >
                  <Heart className={`w-6 h-6 ${isFavorite ? 'fill-current' : ''}`} />
                </button>
                <button className="p-3 bg-navy-700 rounded-xl text-gray-400 hover:text-white transition-colors">
                  <Share2 className="w-6 h-6" />
                </button>
                <a
                  href="#"
                  className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-navy-900 font-semibold rounded-xl transition-colors flex items-center gap-2"
                >
                  応募する
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-navy-700">
              <div>
                <p className="text-gray-500 text-sm">業界</p>
                <p className="text-white font-medium">{company.industry}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">従業員数</p>
                <p className="text-white font-medium">{company.employees.current}名</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">調達ステージ</p>
                <p className="text-white font-medium">{company.funding.stage}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">マッチ度</p>
                <p className="text-emerald-400 font-bold text-xl">{company.matchScore}%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-navy-800 rounded-xl border border-navy-700 overflow-hidden mb-6">
        <div className="flex overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'bg-emerald-500/20 text-emerald-400 border-b-2 border-emerald-500'
                    : 'text-gray-400 hover:bg-navy-700 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <TabContent company={company} activeTab={activeTab} />
    </div>
  );
}
