import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  X,
  Building2,
  Users,
  MapPin,
  Briefcase,
  Heart
} from 'lucide-react';
import { companies, industries, employeeSizes, fundingStages, salaryRanges } from '../data/companies';

function MiniChart({ data }) {
  const max = Math.max(...data.map(d => d.count));
  const min = Math.min(...data.map(d => d.count));
  const range = max - min || 1;

  return (
    <div className="flex items-end gap-0.5 h-6">
      {data.map((d, i) => (
        <div
          key={i}
          className="bg-emerald-500/60 rounded-sm w-2"
          style={{ height: `${((d.count - min) / range) * 100}%`, minHeight: '4px' }}
        />
      ))}
    </div>
  );
}

function FilterSection({ title, children, isOpen, onToggle }) {
  return (
    <div className="border-b border-navy-700 pb-4">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full py-2 text-white font-medium"
      >
        {title}
        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
      {isOpen && <div className="mt-2 space-y-2">{children}</div>}
    </div>
  );
}

function CompanyCard({ company }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="bg-navy-800 rounded-xl border border-navy-700 overflow-hidden card-hover">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center text-white font-bold shrink-0">
              {company.logo}
            </div>
            <div>
              <Link to={`/companies/${company.id}`} className="text-white font-semibold hover:text-emerald-400 transition-colors">
                {company.name}
              </Link>
              <p className="text-gray-400 text-sm">{company.industry} / {company.subIndustry}</p>
            </div>
          </div>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className={`p-2 rounded-lg transition-colors ${
              isFavorite ? 'bg-red-500/20 text-red-400' : 'bg-navy-700 text-gray-400 hover:text-red-400'
            }`}
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        <div className="flex gap-2 mb-4 flex-wrap">
          {company.tags.slice(0, 4).map((tag, i) => (
            <span key={i} className="px-2 py-1 bg-navy-700 text-gray-300 rounded text-xs">
              {tag}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
          <div className="flex items-center gap-2 text-gray-400">
            <Users className="w-4 h-4" />
            <span>{company.employees.current}名</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <MapPin className="w-4 h-4" />
            <span>{company.headquarters.replace('東京都', '')}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <Building2 className="w-4 h-4" />
            <span>{company.funding.stage}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <Briefcase className="w-4 h-4" />
            <span>{company.salesInfo.positions}ポジション</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-navy-700">
          <div>
            <p className="text-gray-500 text-xs mb-1">従業員推移</p>
            <MiniChart data={company.employees.history} />
          </div>
          <div className="text-right">
            <p className="text-gray-500 text-xs">想定年収</p>
            <p className="text-emerald-400 font-semibold">{company.salesInfo.salaryRange}</p>
          </div>
          <div className="text-right">
            <p className="text-gray-500 text-xs">マッチ度</p>
            <p className="text-2xl font-bold text-emerald-400">{company.matchScore}%</p>
          </div>
        </div>
      </div>

      <Link
        to={`/companies/${company.id}`}
        className="block py-3 bg-navy-700 text-center text-emerald-400 font-medium hover:bg-navy-600 transition-colors"
      >
        詳細を見る
      </Link>
    </div>
  );
}

export default function CompaniesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [showFilters, setShowFilters] = useState(true);
  const [openSections, setOpenSections] = useState({
    industry: true,
    size: true,
    funding: false,
    salary: false
  });

  const [filters, setFilters] = useState({
    industries: [],
    sizes: [],
    stages: [],
    salaries: []
  });

  const [sortBy, setSortBy] = useState('matchScore');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const toggleSection = (section) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const toggleFilter = (type, value) => {
    setFilters(prev => ({
      ...prev,
      [type]: prev[type].includes(value)
        ? prev[type].filter(v => v !== value)
        : [...prev[type], value]
    }));
  };

  const filteredCompanies = companies
    .filter(company => {
      if (searchQuery && !company.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !company.industry.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      if (filters.industries.length > 0 && !filters.industries.includes(company.industry.toLowerCase())) {
        return false;
      }
      if (filters.stages.length > 0 && !filters.stages.includes(company.funding.stage.toLowerCase().replace(' ', ''))) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'matchScore':
          return b.matchScore - a.matchScore;
        case 'employees':
          return b.employees.current - a.employees.current;
        case 'salary':
          const salaryA = parseInt(a.salesInfo.salaryRange.split('-')[1]);
          const salaryB = parseInt(b.salesInfo.salaryRange.split('-')[1]);
          return salaryB - salaryA;
        case 'growth':
          const growthA = ((a.employees.current - a.employees.history[0].count) / a.employees.history[0].count) * 100;
          const growthB = ((b.employees.current - b.employees.history[0].count) / b.employees.history[0].count) * 100;
          return growthB - growthA;
        default:
          return 0;
      }
    });

  const activeFiltersCount = Object.values(filters).flat().length;

  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">企業を探す</h1>
        <p className="text-gray-400">データに基づいた企業分析で、最適な転職先を見つけましょう</p>
      </div>

      {/* Search and Sort */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="企業名、業界で検索"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-navy-800 border border-navy-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`md:hidden px-4 py-3 rounded-xl border flex items-center gap-2 ${
            showFilters ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-navy-800 border-navy-700 text-gray-300'
          }`}
        >
          <Filter className="w-5 h-5" />
          フィルター
          {activeFiltersCount > 0 && (
            <span className="bg-emerald-500 text-navy-900 text-xs font-bold px-2 py-0.5 rounded-full">
              {activeFiltersCount}
            </span>
          )}
        </button>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-3 bg-navy-800 border border-navy-700 rounded-xl text-white focus:outline-none focus:border-emerald-500 transition-colors"
        >
          <option value="matchScore">マッチ度順</option>
          <option value="employees">従業員数順</option>
          <option value="salary">年収順</option>
          <option value="growth">成長率順</option>
        </select>
      </div>

      <div className="flex gap-8">
        {/* Filters Sidebar */}
        <aside className={`${showFilters ? 'block' : 'hidden'} md:block w-full md:w-64 shrink-0`}>
          <div className="bg-navy-800 rounded-xl p-6 border border-navy-700 sticky top-24">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-semibold">絞り込み</h2>
              {activeFiltersCount > 0 && (
                <button
                  onClick={() => setFilters({ industries: [], sizes: [], stages: [], salaries: [] })}
                  className="text-emerald-400 text-sm hover:text-emerald-300"
                >
                  クリア
                </button>
              )}
            </div>

            <FilterSection
              title="業界"
              isOpen={openSections.industry}
              onToggle={() => toggleSection('industry')}
            >
              {industries.map((industry) => (
                <label key={industry.id} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={filters.industries.includes(industry.label.toLowerCase())}
                    onChange={() => toggleFilter('industries', industry.label.toLowerCase())}
                    className="w-4 h-4 rounded border-navy-600 bg-navy-700 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-0"
                  />
                  <span className="text-gray-300 text-sm group-hover:text-white transition-colors">
                    {industry.label}
                  </span>
                  <span className="text-gray-500 text-xs ml-auto">({industry.count})</span>
                </label>
              ))}
            </FilterSection>

            <FilterSection
              title="従業員規模"
              isOpen={openSections.size}
              onToggle={() => toggleSection('size')}
            >
              {employeeSizes.map((size) => (
                <label key={size.id} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={filters.sizes.includes(size.id)}
                    onChange={() => toggleFilter('sizes', size.id)}
                    className="w-4 h-4 rounded border-navy-600 bg-navy-700 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-0"
                  />
                  <span className="text-gray-300 text-sm group-hover:text-white transition-colors">
                    {size.label}
                  </span>
                </label>
              ))}
            </FilterSection>

            <FilterSection
              title="資金調達ステージ"
              isOpen={openSections.funding}
              onToggle={() => toggleSection('funding')}
            >
              {fundingStages.map((stage) => (
                <label key={stage.id} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={filters.stages.includes(stage.id)}
                    onChange={() => toggleFilter('stages', stage.id)}
                    className="w-4 h-4 rounded border-navy-600 bg-navy-700 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-0"
                  />
                  <span className="text-gray-300 text-sm group-hover:text-white transition-colors">
                    {stage.label}
                  </span>
                </label>
              ))}
            </FilterSection>

            <FilterSection
              title="営業職年収"
              isOpen={openSections.salary}
              onToggle={() => toggleSection('salary')}
            >
              {salaryRanges.map((range) => (
                <label key={range.id} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={filters.salaries.includes(range.id)}
                    onChange={() => toggleFilter('salaries', range.id)}
                    className="w-4 h-4 rounded border-navy-600 bg-navy-700 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-0"
                  />
                  <span className="text-gray-300 text-sm group-hover:text-white transition-colors">
                    {range.label}
                  </span>
                </label>
              ))}
            </FilterSection>
          </div>
        </aside>

        {/* Company Grid */}
        <div className="flex-1">
          {/* Active Filters */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {Object.entries(filters).flatMap(([type, values]) =>
                values.map((value) => (
                  <button
                    key={`${type}-${value}`}
                    onClick={() => toggleFilter(type, value)}
                    className="flex items-center gap-1 px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-sm"
                  >
                    {value}
                    <X className="w-3 h-3" />
                  </button>
                ))
              )}
            </div>
          )}

          {/* Results Count */}
          <p className="text-gray-400 text-sm mb-4">
            {filteredCompanies.length}件の企業が見つかりました
          </p>

          {/* Company Cards */}
          <div className="grid lg:grid-cols-2 gap-6">
            {filteredCompanies.map((company, index) => (
              <div
                key={company.id}
                className="animate-fadeIn"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CompanyCard company={company} />
              </div>
            ))}
          </div>

          {filteredCompanies.length === 0 && (
            <div className="text-center py-16">
              <Building2 className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-white text-xl mb-2">条件に合う企業が見つかりませんでした</h3>
              <p className="text-gray-400">検索条件を変更してお試しください</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
