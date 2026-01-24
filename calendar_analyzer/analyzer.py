"""業務内容分析・分類モジュール"""

import re
from collections import defaultdict
from typing import List, Dict, Any, Tuple
from datetime import datetime
import pandas as pd


# デフォルトの業務カテゴリとキーワード
DEFAULT_CATEGORIES = {
    'ミーティング': [
        'meeting', 'mtg', 'ミーティング', '会議', '打ち合わせ', '打合せ',
        '定例', 'sync', 'standup', 'スタンドアップ', '朝会', '夕会',
        '1on1', '1:1', 'one on one'
    ],
    '開発・実装': [
        '開発', '実装', 'コーディング', 'coding', 'development', 'dev',
        'プログラミング', 'programming', 'バグ修正', 'bug fix', 'bugfix',
        'feature', '機能開発'
    ],
    'レビュー': [
        'レビュー', 'review', 'PR', 'pull request', 'コードレビュー',
        'code review', 'デザインレビュー', 'design review'
    ],
    '設計・企画': [
        '設計', 'design', '企画', 'planning', 'アーキテクチャ', 'architecture',
        '要件定義', 'requirement', 'spec', '仕様'
    ],
    '調査・学習': [
        '調査', 'research', '学習', 'learning', '勉強', 'study',
        '検証', 'PoC', 'spike', '技術調査'
    ],
    'ドキュメント': [
        'ドキュメント', 'document', 'ドキュメンテーション', 'documentation',
        '文書', '資料作成', 'wiki', 'readme'
    ],
    'サポート・対応': [
        'サポート', 'support', '問い合わせ', 'inquiry', 'お問い合わせ',
        '対応', 'エスカレーション', 'escalation', '障害対応', 'incident'
    ],
    '面接・採用': [
        '面接', 'interview', '採用', 'recruiting', 'hiring',
        'カジュアル面談', 'casual'
    ],
    '社内イベント': [
        '全社', 'all hands', '懇親会', '歓迎会', '送別会',
        'オフサイト', 'offsite', 'チームビルディング', 'team building',
        'ランチ', 'lunch', '飲み会'
    ],
    '休暇・休憩': [
        '休暇', '休み', '有給', 'PTO', 'vacation', 'holiday',
        '休憩', 'break', 'ブロック', 'block'
    ],
}


class WorkAnalyzer:
    """業務内容分析クラス"""

    def __init__(self, categories: Dict[str, List[str]] = None):
        """
        初期化

        Args:
            categories: カスタム業務カテゴリ（指定しない場合はデフォルトを使用）
        """
        self.categories = categories or DEFAULT_CATEGORIES
        self._compile_patterns()

    def _compile_patterns(self):
        """カテゴリキーワードを正規表現パターンにコンパイル"""
        self.patterns = {}
        for category, keywords in self.categories.items():
            # 大文字小文字を無視してマッチ
            pattern = '|'.join(re.escape(kw) for kw in keywords)
            self.patterns[category] = re.compile(pattern, re.IGNORECASE)

    def categorize_event(self, event: Dict[str, Any]) -> str:
        """
        イベントを業務カテゴリに分類

        Args:
            event: 解析済みイベントデータ

        Returns:
            業務カテゴリ名
        """
        # タイトルと説明文を結合して検索
        text = f"{event.get('title', '')} {event.get('description', '')}"

        for category, pattern in self.patterns.items():
            if pattern.search(text):
                return category

        return 'その他'

    def analyze_events(self, events: List[Dict[str, Any]]) -> pd.DataFrame:
        """
        イベントリストを分析してDataFrameに変換

        Args:
            events: 解析済みイベントのリスト

        Returns:
            分析結果を含むDataFrame
        """
        data = []
        for event in events:
            category = self.categorize_event(event)
            data.append({
                'title': event['title'],
                'category': category,
                'start_time': event['start_time'],
                'end_time': event['end_time'],
                'duration_minutes': event['duration_minutes'],
                'duration_hours': event['duration_minutes'] / 60,
                'date': event['start_time'].date(),
                'weekday': event['start_time'].strftime('%A'),
                'is_all_day': event['is_all_day'],
                'attendees_count': len(event.get('attendees', [])),
                'recurring': event.get('recurring', False),
            })

        return pd.DataFrame(data)

    def get_summary_by_category(self, df: pd.DataFrame) -> pd.DataFrame:
        """
        カテゴリ別の集計を取得

        Args:
            df: 分析済みのDataFrame

        Returns:
            カテゴリ別集計のDataFrame
        """
        summary = df.groupby('category').agg({
            'duration_hours': ['sum', 'mean', 'count'],
            'attendees_count': 'mean'
        }).round(2)

        summary.columns = ['合計時間(h)', '平均時間(h)', '件数', '平均参加者数']
        summary = summary.sort_values('合計時間(h)', ascending=False)

        # パーセンテージを追加
        total_hours = summary['合計時間(h)'].sum()
        if total_hours > 0:
            summary['割合(%)'] = (summary['合計時間(h)'] / total_hours * 100).round(1)

        return summary

    def get_summary_by_date(self, df: pd.DataFrame) -> pd.DataFrame:
        """
        日別の集計を取得

        Args:
            df: 分析済みのDataFrame

        Returns:
            日別集計のDataFrame
        """
        summary = df.groupby('date').agg({
            'duration_hours': 'sum',
            'title': 'count'
        }).round(2)

        summary.columns = ['合計時間(h)', '予定数']
        return summary

    def get_summary_by_weekday(self, df: pd.DataFrame) -> pd.DataFrame:
        """
        曜日別の集計を取得

        Args:
            df: 分析済みのDataFrame

        Returns:
            曜日別集計のDataFrame
        """
        weekday_order = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

        summary = df.groupby('weekday').agg({
            'duration_hours': ['sum', 'mean'],
            'title': 'count'
        }).round(2)

        summary.columns = ['合計時間(h)', '平均時間(h)', '予定数']

        # 曜日順にソート
        summary = summary.reindex([d for d in weekday_order if d in summary.index])

        return summary

    def get_top_recurring_events(self, df: pd.DataFrame, top_n: int = 10) -> pd.DataFrame:
        """
        頻出する定期予定を取得

        Args:
            df: 分析済みのDataFrame
            top_n: 取得する件数

        Returns:
            頻出予定のDataFrame
        """
        recurring = df[df['recurring'] == True].copy()

        if recurring.empty:
            return pd.DataFrame()

        summary = recurring.groupby('title').agg({
            'duration_hours': 'sum',
            'category': 'first',
            'date': 'count'
        }).round(2)

        summary.columns = ['合計時間(h)', 'カテゴリ', '回数']
        summary = summary.sort_values('回数', ascending=False).head(top_n)

        return summary

    def get_time_distribution(self, df: pd.DataFrame) -> Dict[str, float]:
        """
        時間帯別の分布を取得

        Args:
            df: 分析済みのDataFrame

        Returns:
            時間帯別の予定数
        """
        df_copy = df.copy()
        df_copy['hour'] = df_copy['start_time'].apply(lambda x: x.hour)

        distribution = df_copy.groupby('hour')['title'].count().to_dict()
        return distribution
