import ICAL from 'ical.js';
import type { CalendarEvent, EventCategory, AnalysisPeriod } from '../types/event';

// カテゴリ分類用のキーワード
const CATEGORY_KEYWORDS: Record<EventCategory, string[]> = {
  meeting: [
    'mtg', 'ミーティング', '会議', '打ち合わせ', '打合せ', '定例',
    'meeting', 'sync', 'standup', 'スタンドアップ', '朝会', '夕会',
    'all hands', '全体会議', '部会', '課会'
  ],
  sales: [
    '商談', '提案', '営業', 'プレゼン', 'デモ', '顧客', 'クライアント',
    'client', 'customer', 'sales', 'proposal', 'demo', 'pitch',
    '訪問', '来訪', '面談'
  ],
  oneOnOne: [
    '1on1', '1:1', 'one on one', 'メンタリング', 'メンター',
    'coaching', 'コーチング', '面談', 'キャリア', '相談',
    'mentoring', 'mentor'
  ],
  focusWork: [
    '作業', '開発', '実装', 'コーディング', 'coding', 'dev',
    '執筆', 'ライティング', 'writing', '設計', 'design',
    '集中', 'focus', 'deep work', '分析', 'analysis',
    'レビュー', 'review', 'pr', 'コードレビュー'
  ],
  other: []
};

/**
 * タイトルからカテゴリを推定
 */
function categorizeEvent(title: string, description: string): EventCategory {
  const text = `${title} ${description}`.toLowerCase();

  // 1on1を最初にチェック（他のカテゴリより優先）
  for (const keyword of CATEGORY_KEYWORDS.oneOnOne) {
    if (text.includes(keyword.toLowerCase())) {
      return 'oneOnOne';
    }
  }

  // 商談・営業
  for (const keyword of CATEGORY_KEYWORDS.sales) {
    if (text.includes(keyword.toLowerCase())) {
      return 'sales';
    }
  }

  // 作業・集中時間
  for (const keyword of CATEGORY_KEYWORDS.focusWork) {
    if (text.includes(keyword.toLowerCase())) {
      return 'focusWork';
    }
  }

  // ミーティング
  for (const keyword of CATEGORY_KEYWORDS.meeting) {
    if (text.includes(keyword.toLowerCase())) {
      return 'meeting';
    }
  }

  return 'other';
}

/**
 * 分析期間に基づいて開始日を計算
 */
function getStartDateForPeriod(period: AnalysisPeriod): Date {
  if (period === 'all') {
    return new Date(0); // Unix epoch
  }

  const now = new Date();
  const startDate = new Date(now);
  startDate.setDate(now.getDate() - period);
  startDate.setHours(0, 0, 0, 0);
  return startDate;
}

/**
 * ICSファイルの内容をパースしてイベントリストを返す
 */
export function parseICS(
  icsContent: string,
  period: AnalysisPeriod = 30
): CalendarEvent[] {
  const jcalData = ICAL.parse(icsContent);
  const vcalendar = new ICAL.Component(jcalData);
  const vevents = vcalendar.getAllSubcomponents('vevent');

  const now = new Date();
  const startDate = getStartDateForPeriod(period);

  const events: CalendarEvent[] = [];

  for (const vevent of vevents) {
    try {
      const event = new ICAL.Event(vevent);

      const eventStart = event.startDate.toJSDate();
      const eventEnd = event.endDate.toJSDate();

      // 分析期間外のイベントはスキップ
      if (eventStart < startDate || eventStart > now) {
        continue;
      }

      // 終日イベントはスキップ（稼働時間計算から除外）
      const dtstart = vevent.getFirstPropertyValue('dtstart');
      if (dtstart && typeof dtstart === 'object' && 'isDate' in dtstart && dtstart.isDate) {
        continue;
      }

      const durationMinutes = Math.round(
        (eventEnd.getTime() - eventStart.getTime()) / (1000 * 60)
      );

      // 異常な長さのイベントはスキップ（24時間以上）
      if (durationMinutes > 24 * 60 || durationMinutes <= 0) {
        continue;
      }

      const title = event.summary || '';
      const description = event.description || '';

      events.push({
        id: `${eventStart.getTime()}-${title}`,
        title,
        description,
        startDate: eventStart,
        endDate: eventEnd,
        durationMinutes,
        category: categorizeEvent(title, description),
      });
    } catch {
      // パースに失敗したイベントはスキップ
      continue;
    }
  }

  // 開始日時でソート
  events.sort((a, b) => a.startDate.getTime() - b.startDate.getTime());

  return events;
}

/**
 * ファイルからICS内容を読み込む
 */
export function readICSFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const content = e.target?.result;
      if (typeof content === 'string') {
        resolve(content);
      } else {
        reject(new Error('ファイルの読み込みに失敗しました'));
      }
    };

    reader.onerror = () => {
      reject(new Error('ファイルの読み込みに失敗しました'));
    };

    reader.readAsText(file);
  });
}
