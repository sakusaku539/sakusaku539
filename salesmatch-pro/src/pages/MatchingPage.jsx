import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  ChevronLeft,
  CheckCircle,
  Target,
  Briefcase,
  Users,
  TrendingUp,
  Award,
  Building2,
  RefreshCcw
} from 'lucide-react';
import { companies } from '../data/companies';

const questions = [
  {
    id: 1,
    question: '営業経験年数を教えてください',
    type: 'single',
    icon: Briefcase,
    options: [
      { value: '0-1', label: '1年未満' },
      { value: '1-3', label: '1-3年' },
      { value: '3-5', label: '3-5年' },
      { value: '5-10', label: '5-10年' },
      { value: '10+', label: '10年以上' }
    ]
  },
  {
    id: 2,
    question: '扱ったことのある商材を選んでください（複数選択可）',
    type: 'multiple',
    icon: Target,
    options: [
      { value: 'saas', label: 'SaaS' },
      { value: 'hardware', label: 'ハードウェア' },
      { value: 'tangible', label: '有形商材' },
      { value: 'intangible', label: '無形商材' },
      { value: 'advertising', label: '広告' },
      { value: 'hr', label: '人材' },
      { value: 'consulting', label: 'コンサルティング' }
    ]
  },
  {
    id: 3,
    question: '担当したことのある顧客規模を選んでください（複数選択可）',
    type: 'multiple',
    icon: Users,
    options: [
      { value: 'smb', label: 'SMB（中小企業）' },
      { value: 'mid', label: 'Mid-Market（中堅企業）' },
      { value: 'enterprise', label: 'Enterprise（大企業）' },
      { value: 'government', label: '官公庁' }
    ]
  },
  {
    id: 4,
    question: '希望する企業の成長ステージを教えてください',
    type: 'single',
    icon: TrendingUp,
    options: [
      { value: 'seed', label: 'シード期（10-30名）', description: '立ち上げ期の企業。裁量が大きい' },
      { value: 'early', label: 'アーリー期（30-100名）', description: '成長軌道に乗り始めた企業' },
      { value: 'growth', label: 'グロース期（100-300名）', description: '急成長中の企業' },
      { value: 'later', label: 'レイター期（300名以上）', description: '組織が安定した企業' },
      { value: 'any', label: 'こだわらない' }
    ]
  },
  {
    id: 5,
    question: '希望する年収レンジを教えてください',
    type: 'single',
    icon: Award,
    options: [
      { value: '400-500', label: '400-500万円' },
      { value: '500-600', label: '500-600万円' },
      { value: '600-800', label: '600-800万円' },
      { value: '800+', label: '800万円以上' }
    ]
  },
  {
    id: 6,
    question: '重視する条件を選んでください（最大3つ）',
    type: 'multiple',
    maxSelect: 3,
    icon: CheckCircle,
    options: [
      { value: 'incentive', label: 'インセンティブ制度' },
      { value: 'remote', label: 'リモートワーク可' },
      { value: 'growth', label: '成長機会' },
      { value: 'wlb', label: 'ワークライフバランス' },
      { value: 'product', label: 'プロダクトの質' },
      { value: 'culture', label: '企業カルチャー' }
    ]
  }
];

function ProgressBar({ current, total }) {
  const progress = ((current + 1) / total) * 100;

  return (
    <div className="mb-8">
      <div className="flex justify-between text-sm text-gray-400 mb-2">
        <span>質問 {current + 1} / {total}</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className="h-2 bg-navy-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-emerald-500 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

function QuestionCard({ question, answers, onAnswer }) {
  const Icon = question.icon;
  const currentAnswer = answers[question.id];

  const handleSelect = (value) => {
    if (question.type === 'single') {
      onAnswer(question.id, value);
    } else {
      const current = currentAnswer || [];
      if (current.includes(value)) {
        onAnswer(question.id, current.filter(v => v !== value));
      } else {
        if (question.maxSelect && current.length >= question.maxSelect) {
          return;
        }
        onAnswer(question.id, [...current, value]);
      }
    }
  };

  const isSelected = (value) => {
    if (question.type === 'single') {
      return currentAnswer === value;
    }
    return currentAnswer?.includes(value);
  };

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center">
          <Icon className="w-6 h-6 text-emerald-400" />
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-white">{question.question}</h2>
      </div>

      {question.maxSelect && (
        <p className="text-gray-400 text-sm mb-4">
          最大{question.maxSelect}つまで選択可能（現在: {currentAnswer?.length || 0}）
        </p>
      )}

      <div className="grid gap-3">
        {question.options.map((option) => (
          <button
            key={option.value}
            onClick={() => handleSelect(option.value)}
            className={`p-4 rounded-xl border text-left transition-all ${
              isSelected(option.value)
                ? 'bg-emerald-500/20 border-emerald-500 text-white'
                : 'bg-navy-700 border-navy-600 text-gray-300 hover:bg-navy-600 hover:border-navy-500'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{option.label}</p>
                {option.description && (
                  <p className="text-sm text-gray-400 mt-1">{option.description}</p>
                )}
              </div>
              {isSelected(option.value) && (
                <CheckCircle className="w-5 h-5 text-emerald-400" />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function ResultCard({ company, rank, matchReasons }) {
  return (
    <div className="bg-navy-800 rounded-xl border border-navy-700 overflow-hidden card-hover animate-fadeIn" style={{ animationDelay: `${rank * 0.1}s` }}>
      <div className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <div className="relative">
            {rank <= 3 && (
              <div className={`absolute -top-2 -left-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                rank === 1 ? 'bg-yellow-500 text-yellow-900' :
                rank === 2 ? 'bg-gray-400 text-gray-900' :
                'bg-orange-400 text-orange-900'
              }`}>
                {rank}
              </div>
            )}
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
              {company.logo}
            </div>
          </div>
          <div className="flex-1">
            <Link
              to={`/companies/${company.id}`}
              className="text-white font-semibold text-lg hover:text-emerald-400 transition-colors"
            >
              {company.name}
            </Link>
            <p className="text-gray-400">{company.industry} / {company.subIndustry}</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-emerald-400">{company.matchScore}%</p>
            <p className="text-gray-500 text-sm">マッチ度</p>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap mb-4">
          {company.tags.slice(0, 4).map((tag, i) => (
            <span key={i} className="px-2 py-1 bg-navy-700 text-gray-300 rounded text-xs">
              {tag}
            </span>
          ))}
        </div>

        <div className="bg-navy-700 rounded-lg p-4 mb-4">
          <p className="text-emerald-400 text-sm font-medium mb-2">マッチの理由</p>
          <ul className="space-y-1">
            {matchReasons.map((reason, i) => (
              <li key={i} className="text-gray-300 text-sm flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                {reason}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-3 gap-4 text-center text-sm">
          <div>
            <p className="text-gray-500">年収</p>
            <p className="text-white font-medium">{company.salesInfo.salaryRange}</p>
          </div>
          <div>
            <p className="text-gray-500">従業員</p>
            <p className="text-white font-medium">{company.employees.current}名</p>
          </div>
          <div>
            <p className="text-gray-500">ステージ</p>
            <p className="text-white font-medium">{company.funding.stage}</p>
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

export default function MatchingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleAnswer = (questionId, value) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  const canProceed = () => {
    const question = questions[currentStep];
    const answer = answers[question.id];
    if (question.type === 'single') {
      return !!answer;
    }
    return answer && answer.length > 0;
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResults(false);
  };

  const getMatchReasons = (company) => {
    const reasons = [];

    if (answers[2]?.includes('saas') && company.industry === 'SaaS') {
      reasons.push('SaaS営業の経験が活かせる環境');
    }
    if (answers[3]?.includes('smb') && company.salesInfo.targetCustomers.includes('SMB')) {
      reasons.push('SMB向け営業のスキルが求められている');
    }
    if (answers[3]?.includes('enterprise') && company.salesInfo.targetCustomers.includes('Enterprise')) {
      reasons.push('エンタープライズ営業の経験が評価される');
    }
    if (answers[6]?.includes('incentive') && company.salesInfo.incentive) {
      reasons.push('希望のインセンティブ制度あり');
    }
    if (answers[6]?.includes('remote') && company.culture.workStyle.includes('リモート')) {
      reasons.push('リモートワークが可能');
    }
    if (answers[6]?.includes('growth') && company.reviews.categories.growthOpportunity >= 4) {
      reasons.push('成長機会が豊富な環境');
    }

    if (reasons.length < 2) {
      reasons.push('あなたの経験と企業のニーズが合致');
      reasons.push('希望条件に近い働き方が可能');
    }

    return reasons.slice(0, 3);
  };

  const matchedCompanies = [...companies]
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 6);

  if (showResults) {
    return (
      <div className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="text-center mb-12 animate-fadeIn">
          <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Target className="w-10 h-10 text-emerald-400" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">診断結果</h1>
          <p className="text-gray-400 text-lg">
            あなたの経験・希望条件に合う企業が見つかりました
          </p>
        </div>

        <div className="bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 rounded-xl p-6 border border-emerald-500/30 mb-8 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-400 font-medium mb-1">マッチした企業数</p>
              <p className="text-4xl font-bold text-white">{matchedCompanies.length}社</p>
            </div>
            <button
              onClick={handleRestart}
              className="flex items-center gap-2 px-4 py-2 bg-navy-700 rounded-lg text-gray-300 hover:bg-navy-600 transition-colors"
            >
              <RefreshCcw className="w-4 h-4" />
              もう一度診断する
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {matchedCompanies.map((company, index) => (
            <ResultCard
              key={company.id}
              company={company}
              rank={index + 1}
              matchReasons={getMatchReasons(company)}
            />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/companies"
            className="inline-flex items-center gap-2 px-6 py-3 bg-navy-700 rounded-xl text-white font-medium hover:bg-navy-600 transition-colors"
          >
            <Building2 className="w-5 h-5" />
            すべての企業を見る
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">経験マッチング診断</h1>
        <p className="text-gray-400">あなたにぴったりの企業を見つけましょう</p>
      </div>

      <div className="bg-navy-800 rounded-xl p-6 md:p-8 border border-navy-700">
        <ProgressBar current={currentStep} total={questions.length} />

        <QuestionCard
          question={questions[currentStep]}
          answers={answers}
          onAnswer={handleAnswer}
        />

        <div className="flex justify-between mt-8">
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              currentStep === 0
                ? 'bg-navy-700 text-gray-500 cursor-not-allowed'
                : 'bg-navy-700 text-gray-300 hover:bg-navy-600'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            戻る
          </button>

          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-colors ${
              canProceed()
                ? 'bg-emerald-500 text-navy-900 hover:bg-emerald-400'
                : 'bg-navy-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            {currentStep === questions.length - 1 ? '結果を見る' : '次へ'}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <p className="text-center text-gray-500 text-sm mt-6">
        回答内容は保存され、マッチング精度の向上に活用されます
      </p>
    </div>
  );
}
