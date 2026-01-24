export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  durationMinutes: number;
  category: EventCategory;
}

export type EventCategory =
  | 'meeting'
  | 'sales'
  | 'oneOnOne'
  | 'focusWork'
  | 'other';

export const CATEGORY_LABELS: Record<EventCategory, string> = {
  meeting: 'ミーティング',
  sales: '商談・営業',
  oneOnOne: '1on1・メンタリング',
  focusWork: '作業・集中時間',
  other: 'その他',
};

export const CATEGORY_COLORS: Record<EventCategory, string> = {
  meeting: '#3B82F6',    // blue
  sales: '#10B981',      // green
  oneOnOne: '#8B5CF6',   // purple
  focusWork: '#F59E0B',  // amber
  other: '#6B7280',      // gray
};

export type AnalysisPeriod = 30 | 60 | 90 | 'all';
