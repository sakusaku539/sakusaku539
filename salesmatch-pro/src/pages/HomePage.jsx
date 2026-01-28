import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  TrendingUp,
  Building2,
  Users,
  Target,
  ChevronRight,
  BarChart3,
  LineChart,
  Star,
  ArrowRight
} from 'lucide-react';
import { companies } from '../data/companies';

function MiniChart({ data }) {
  const max = Math.max(...data.map(d => d.count));
  const min = Math.min(...data.map(d => d.count));
  const range = max - min || 1;

  return (
    <div className="flex items-end gap-1 h-8">
      {data.map((d, i) => (
        <div
          key={i}
          className="bg-emerald-500/60 rounded-sm w-3"
          style={{ height: `${((d.count - min) / range) * 100}%`, minHeight: '4px' }}
        />
      ))}
    </div>
  );
}

function CompanyCard({ company }) {
  return (
    <Link
      to={`/companies/${company.id}`}
      className="bg-navy-800 rounded-xl p-6 card-hover border border-navy-700 flex flex-col min-w-[280px]"
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shrink-0">
          {company.logo}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold truncate">{company.name}</h3>
          <p className="text-gray-400 text-sm">{company.industry}</p>
        </div>
      </div>

      <div className="flex gap-2 mb-4 flex-wrap">
        {company.tags.slice(0, 3).map((tag, i) => (
          <span key={i} className="px-2 py-1 bg-navy-700 text-gray-300 rounded text-xs">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-navy-700">
        <div>
          <p className="text-gray-400 text-xs">従業員推移</p>
          <MiniChart data={company.employees.history} />
        </div>
        <div className="text-right">
          <p className="text-gray-400 text-xs">マッチ度</p>
          <p className="text-2xl font-bold text-emerald-400">{company.matchScore}%</p>
        </div>
      </div>
    </Link>
  );
}

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="bg-navy-800 rounded-xl p-6 border border-navy-700 card-hover">
      <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-emerald-400" />
      </div>
      <h3 className="text-white font-semibold text-lg mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{description}</p>
    </div>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/companies?q=${searchQuery}&industry=${selectedIndustry}`);
  };

  const featuredCompanies = [...companies].sort((a, b) => b.matchScore - a.matchScore).slice(0, 4);
  const growingCompanies = [...companies].sort((a, b) => {
    const growthA = ((a.employees.current - a.employees.history[0].count) / a.employees.history[0].count) * 100;
    const growthB = ((b.employees.current - b.employees.history[0].count) / b.employees.history[0].count) * 100;
    return growthB - growthA;
  }).slice(0, 4);

  return (
    <div className={`transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-navy-800 to-navy-900 py-20 md:py-32">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fadeIn">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              営業の転職に、<br />
              <span className="text-emerald-400">確かなデータを。</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              企業の「見えない情報」を可視化。
              スクレイピング・官報分析・採用デック解析で、
              営業パーソンが本当に知りたい情報を提供します。
            </p>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-4xl mx-auto animate-fadeIn" style={{ animationDelay: '0.2s' }}>
            <div className="bg-navy-800 rounded-2xl p-4 border border-navy-700 shadow-xl">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="企業名、業界、キーワードで検索"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-navy-700 border border-navy-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>
                <select
                  value={selectedIndustry}
                  onChange={(e) => setSelectedIndustry(e.target.value)}
                  className="px-4 py-3 bg-navy-700 border border-navy-600 rounded-xl text-white focus:outline-none focus:border-emerald-500 transition-colors"
                >
                  <option value="">業界を選択</option>
                  <option value="saas">SaaS</option>
                  <option value="fintech">Fintech</option>
                  <option value="hrtech">HR Tech</option>
                  <option value="healthtech">Health Tech</option>
                  <option value="edtech">Ed Tech</option>
                </select>
                <button
                  type="submit"
                  className="px-8 py-3 bg-emerald-500 hover:bg-emerald-400 text-navy-900 font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <Search className="w-5 h-5" />
                  検索
                </button>
              </div>
            </div>
          </form>

          {/* Quick stats */}
          <div className="flex justify-center gap-8 md:gap-16 mt-12 animate-fadeIn" style={{ animationDelay: '0.4s' }}>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white">500+</p>
              <p className="text-gray-400 text-sm">掲載企業数</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white">2,000+</p>
              <p className="text-gray-400 text-sm">営業職求人</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white">95%</p>
              <p className="text-gray-400 text-sm">データ精度</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">SalesMatch Proの3つの強み</h2>
            <p className="text-gray-400">データドリブンなアプローチで、転職のミスマッチを防ぐ</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <FeatureCard
              icon={BarChart3}
              title="在籍人数推移データ"
              description="Wantedly・LinkedIn・公式サイトなど複数ソースから従業員数の推移を収集。企業の成長トレンドを可視化します。"
            />
            <FeatureCard
              icon={LineChart}
              title="企業価値分析"
              description="官報データや資金調達情報から企業価値を推定。類似企業との比較で、客観的な評価が可能です。"
            />
            <FeatureCard
              icon={Target}
              title="経験マッチング"
              description="あなたの営業経験と企業の事例をAIが分析。相性の高い企業をスコア化してレコメンドします。"
            />
          </div>
        </div>
      </section>

      {/* Featured Companies */}
      <section className="py-20 bg-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">注目企業</h2>
              <p className="text-gray-400">あなたとの相性が高い企業</p>
            </div>
            <Link
              to="/companies"
              className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              すべて見る
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCompanies.map((company) => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>
        </div>
      </section>

      {/* Growing Companies */}
      <section className="py-20 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">急成長企業ランキング</h2>
              <p className="text-gray-400">従業員数の伸び率が高い企業</p>
            </div>
            <Link
              to="/companies?sort=growth"
              className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              すべて見る
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {growingCompanies.map((company, index) => (
              <div key={company.id} className="relative">
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-navy-900 font-bold text-sm z-10">
                  {index + 1}
                </div>
                <CompanyCard company={company} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-emerald-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
            あなたに最適な企業を見つけよう
          </h2>
          <p className="text-navy-800 text-lg mb-8 max-w-2xl mx-auto">
            経験・スキルを登録するだけで、AIがあなたとの相性が高い企業をレコメンド。
            まずは無料診断から始めましょう。
          </p>
          <Link
            to="/matching"
            className="inline-flex items-center gap-2 px-8 py-4 bg-navy-900 text-white font-semibold rounded-xl hover:bg-navy-800 transition-colors"
          >
            マッチング診断を始める
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
