import type { AnalysisResult } from '../types/analysis';
import { formatDate, formatDuration } from '../utils/analyzer';
import { StatCard } from './StatCard';
import { CategoryBreakdown } from './CategoryBreakdown';
import { DayOfWeekChart } from './DayOfWeekChart';
import { HourlyChart } from './HourlyChart';
import { WorkStyleCard } from './WorkStyleCard';

interface AnalysisReportProps {
  result: AnalysisResult;
  onReset: () => void;
  onDownloadPdf: () => void;
  reportRef: React.RefObject<HTMLDivElement | null>;
}

export function AnalysisReport({ result, onReset, onDownloadPdf, reportRef }: AnalysisReportProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* ヘッダー */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">分析レポート</h1>
            <p className="text-gray-600">
              {formatDate(result.periodStart)} 〜 {formatDate(result.periodEnd)}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onDownloadPdf}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              PDF
            </button>
            <button
              onClick={onReset}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              新しい分析
            </button>
          </div>
        </div>

        {/* レポート本体（PDF出力用） */}
        <div ref={reportRef} className="space-y-6">
          {/* 働き方タイプ */}
          <WorkStyleCard
            type={result.workStyle}
            weekendWorkRate={result.weekendWorkRate}
          />

          {/* 基本データ */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard
              title="総予定数"
              value={`${result.totalEvents}件`}
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              }
            />
            <StatCard
              title="総稼働時間"
              value={formatDuration(result.totalHours * 60)}
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />
            <StatCard
              title="1日平均"
              value={formatDuration(result.averageHoursPerDay * 60)}
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              }
            />
            <StatCard
              title="週末稼働率"
              value={`${result.weekendWorkRate.toFixed(1)}%`}
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              }
            />
          </div>

          {/* カテゴリ別 */}
          <CategoryBreakdown data={result.categoryBreakdown} />

          {/* 曜日別・時間帯別 */}
          <div className="grid md:grid-cols-2 gap-6">
            <DayOfWeekChart data={result.dayOfWeekBreakdown} />
            <HourlyChart data={result.hourlyDistribution} />
          </div>
        </div>

        {/* フッター */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>このレポートはブラウザ内で生成されました。データはサーバーに送信されていません。</p>
        </div>
      </div>
    </div>
  );
}
