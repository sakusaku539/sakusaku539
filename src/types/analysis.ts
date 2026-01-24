import type { EventCategory } from './event';

export interface AnalysisResult {
  // 基本データ
  periodStart: Date;
  periodEnd: Date;
  totalEvents: number;
  totalHours: number;
  averageHoursPerDay: number;

  // カテゴリ別時間
  categoryBreakdown: CategoryBreakdown[];

  // 曜日別稼働時間
  dayOfWeekBreakdown: DayOfWeekBreakdown[];

  // 時間帯別分布
  hourlyDistribution: HourlyDistribution[];

  // 週末稼働率
  weekendWorkRate: number;

  // 働き方タイプ
  workStyle: WorkStyleType;
}

export interface CategoryBreakdown {
  category: EventCategory;
  totalMinutes: number;
  percentage: number;
  eventCount: number;
}

export interface DayOfWeekBreakdown {
  dayOfWeek: number; // 0=日, 1=月, ... 6=土
  dayLabel: string;
  totalMinutes: number;
  averageMinutes: number;
}

export interface HourlyDistribution {
  hour: number;
  eventCount: number;
  totalMinutes: number;
}

export type WorkStyleType =
  | 'executor'      // エグゼキューター型
  | 'collaborator'  // コラボレーター型
  | 'creator'       // クリエイター型
  | 'communicator'  // コミュニケーター型
  | 'balanced';     // バランス型

export interface WorkStyleInfo {
  type: WorkStyleType;
  label: string;
  description: string;
  characteristics: string[];
  color: string;
}

export const WORK_STYLE_INFO: Record<WorkStyleType, WorkStyleInfo> = {
  executor: {
    type: 'executor',
    label: 'エグゼキューター型',
    description: '実行力重視でタスクを着実にこなすタイプ',
    characteristics: [
      '作業時間が多く、集中してタスクをこなす',
      '会議よりも実務を重視する傾向',
      '独立して成果を出せる',
    ],
    color: '#F59E0B',
  },
  collaborator: {
    type: 'collaborator',
    label: 'コラボレーター型',
    description: 'チームワークを重視し、連携して仕事を進めるタイプ',
    characteristics: [
      'ミーティングが多く、チームとの連携を重視',
      'コミュニケーションを通じて成果を出す',
      '調整役として活躍することが多い',
    ],
    color: '#3B82F6',
  },
  creator: {
    type: 'creator',
    label: 'クリエイター型',
    description: '集中作業が多く、一人で黙々と進めるタイプ',
    characteristics: [
      '深い集中時間を確保している',
      'クリエイティブな作業に多くの時間を使う',
      '自律的に仕事を進められる',
    ],
    color: '#8B5CF6',
  },
  communicator: {
    type: 'communicator',
    label: 'コミュニケーター型',
    description: '1on1や商談が多く、対話を通じて成果を出すタイプ',
    characteristics: [
      '1on1やメンタリングの時間が多い',
      '人材育成やチームビルディングに貢献',
      '対話を通じて課題を解決する',
    ],
    color: '#10B981',
  },
  balanced: {
    type: 'balanced',
    label: 'バランス型',
    description: '様々な業務をバランスよくこなすオールラウンダー',
    characteristics: [
      '特定の業務に偏らないバランスの良い働き方',
      '状況に応じて柔軟に対応できる',
      '多様なスキルを活かせる',
    ],
    color: '#6B7280',
  },
};

export const DAY_LABELS = ['日', '月', '火', '水', '木', '金', '土'];
