import type { CalendarEvent, EventCategory } from '../types/event';
import type {
  AnalysisResult,
  CategoryBreakdown,
  DayOfWeekBreakdown,
  HourlyDistribution,
  WorkStyleType,
} from '../types/analysis';
import { DAY_LABELS } from '../types/analysis';

/**
 * イベントリストを分析してレポートを生成
 */
export function analyzeEvents(events: CalendarEvent[]): AnalysisResult {
  if (events.length === 0) {
    return createEmptyResult();
  }

  // 基本データ
  const periodStart = events[0].startDate;
  const periodEnd = events[events.length - 1].endDate;
  const totalMinutes = events.reduce((sum, e) => sum + e.durationMinutes, 0);
  const totalHours = totalMinutes / 60;

  // 期間内の日数を計算
  const daysDiff = Math.max(
    1,
    Math.ceil((periodEnd.getTime() - periodStart.getTime()) / (1000 * 60 * 60 * 24))
  );
  const averageHoursPerDay = totalHours / daysDiff;

  // カテゴリ別集計
  const categoryBreakdown = calculateCategoryBreakdown(events, totalMinutes);

  // 曜日別集計
  const dayOfWeekBreakdown = calculateDayOfWeekBreakdown(events, periodStart, periodEnd);

  // 時間帯別分布
  const hourlyDistribution = calculateHourlyDistribution(events);

  // 週末稼働率
  const weekendWorkRate = calculateWeekendWorkRate(events);

  // 働き方タイプ判定
  const workStyle = determineWorkStyle(categoryBreakdown, weekendWorkRate);

  return {
    periodStart,
    periodEnd,
    totalEvents: events.length,
    totalHours,
    averageHoursPerDay,
    categoryBreakdown,
    dayOfWeekBreakdown,
    hourlyDistribution,
    weekendWorkRate,
    workStyle,
  };
}

function createEmptyResult(): AnalysisResult {
  return {
    periodStart: new Date(),
    periodEnd: new Date(),
    totalEvents: 0,
    totalHours: 0,
    averageHoursPerDay: 0,
    categoryBreakdown: [],
    dayOfWeekBreakdown: DAY_LABELS.map((label, i) => ({
      dayOfWeek: i,
      dayLabel: label,
      totalMinutes: 0,
      averageMinutes: 0,
    })),
    hourlyDistribution: Array.from({ length: 24 }, (_, i) => ({
      hour: i,
      eventCount: 0,
      totalMinutes: 0,
    })),
    weekendWorkRate: 0,
    workStyle: 'balanced',
  };
}

function calculateCategoryBreakdown(
  events: CalendarEvent[],
  totalMinutes: number
): CategoryBreakdown[] {
  const categories: EventCategory[] = ['meeting', 'sales', 'oneOnOne', 'focusWork', 'other'];
  const breakdown: CategoryBreakdown[] = [];

  for (const category of categories) {
    const categoryEvents = events.filter((e) => e.category === category);
    const categoryMinutes = categoryEvents.reduce((sum, e) => sum + e.durationMinutes, 0);

    breakdown.push({
      category,
      totalMinutes: categoryMinutes,
      percentage: totalMinutes > 0 ? (categoryMinutes / totalMinutes) * 100 : 0,
      eventCount: categoryEvents.length,
    });
  }

  return breakdown.sort((a, b) => b.totalMinutes - a.totalMinutes);
}

function calculateDayOfWeekBreakdown(
  events: CalendarEvent[],
  periodStart: Date,
  periodEnd: Date
): DayOfWeekBreakdown[] {
  // 各曜日の出現回数をカウント
  const dayCount: number[] = [0, 0, 0, 0, 0, 0, 0];
  const dayMinutes: number[] = [0, 0, 0, 0, 0, 0, 0];

  // 期間内の各日をカウント
  const current = new Date(periodStart);
  while (current <= periodEnd) {
    dayCount[current.getDay()]++;
    current.setDate(current.getDate() + 1);
  }

  // イベントを曜日別に集計
  for (const event of events) {
    const day = event.startDate.getDay();
    dayMinutes[day] += event.durationMinutes;
  }

  return DAY_LABELS.map((label, i) => ({
    dayOfWeek: i,
    dayLabel: label,
    totalMinutes: dayMinutes[i],
    averageMinutes: dayCount[i] > 0 ? dayMinutes[i] / dayCount[i] : 0,
  }));
}

function calculateHourlyDistribution(events: CalendarEvent[]): HourlyDistribution[] {
  const distribution: HourlyDistribution[] = Array.from({ length: 24 }, (_, i) => ({
    hour: i,
    eventCount: 0,
    totalMinutes: 0,
  }));

  for (const event of events) {
    const startHour = event.startDate.getHours();
    distribution[startHour].eventCount++;
    distribution[startHour].totalMinutes += event.durationMinutes;
  }

  return distribution;
}

function calculateWeekendWorkRate(events: CalendarEvent[]): number {
  const weekendEvents = events.filter((e) => {
    const day = e.startDate.getDay();
    return day === 0 || day === 6;
  });

  if (events.length === 0) return 0;
  return (weekendEvents.length / events.length) * 100;
}

function determineWorkStyle(
  categoryBreakdown: CategoryBreakdown[],
  weekendWorkRate: number
): WorkStyleType {
  const getPercentage = (category: EventCategory): number => {
    const item = categoryBreakdown.find((c) => c.category === category);
    return item?.percentage || 0;
  };

  const meetingPct = getPercentage('meeting');
  const salesPct = getPercentage('sales');
  const oneOnOnePct = getPercentage('oneOnOne');
  const focusWorkPct = getPercentage('focusWork');

  // 1on1・メンタリングが20%以上 → コミュニケーター型
  if (oneOnOnePct >= 20) {
    return 'communicator';
  }

  // 作業・集中時間が50%以上 → クリエイター型
  if (focusWorkPct >= 50) {
    return 'creator';
  }

  // ミーティングが50%以上 → コラボレーター型
  if (meetingPct >= 50) {
    return 'collaborator';
  }

  // 作業 + 商談が50%以上で、ミーティングが少ない → エグゼキューター型
  if (focusWorkPct + salesPct >= 50 && meetingPct < 30) {
    return 'executor';
  }

  // 商談・営業が30%以上 → エグゼキューター型（営業寄り）
  if (salesPct >= 30) {
    return 'executor';
  }

  // 週末稼働率が高い + 作業時間が多い → クリエイター型
  if (weekendWorkRate >= 10 && focusWorkPct >= 30) {
    return 'creator';
  }

  // どれも当てはまらない → バランス型
  return 'balanced';
}

/**
 * 時間をフォーマット（例: 2時間30分）
 */
export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);

  if (hours === 0) {
    return `${mins}分`;
  }
  if (mins === 0) {
    return `${hours}時間`;
  }
  return `${hours}時間${mins}分`;
}

/**
 * 日付をフォーマット（例: 2024年1月1日）
 */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
