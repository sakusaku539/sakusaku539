"""
Calendar Analyzer - ICSファイルから業務分析するWebアプリ
Google Cloud Console の設定不要！
"""

from datetime import datetime, timedelta
from flask import Flask, request, render_template, jsonify
from icalendar import Calendar
from dateutil import parser as date_parser
from dateutil.rrule import rrulestr
import pandas as pd

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max

# 業務カテゴリ定義
CATEGORIES = {
    'ミーティング': ['meeting', 'mtg', 'ミーティング', '会議', '打ち合わせ', '打合せ', '定例', 'sync', 'standup', '朝会', '1on1', '1:1', 'weekly', 'daily'],
    '開発・実装': ['開発', '実装', 'コーディング', 'coding', 'development', 'dev', 'プログラミング', 'バグ修正', 'bug fix', 'feature', 'sprint'],
    'レビュー': ['レビュー', 'review', 'PR', 'pull request', 'コードレビュー', 'code review'],
    '設計・企画': ['設計', 'design', '企画', 'planning', 'アーキテクチャ', 'architecture', '要件定義', 'spec', '仕様'],
    '調査・学習': ['調査', 'research', '学習', 'learning', '勉強', 'study', '検証', 'PoC', 'spike'],
    'ドキュメント': ['ドキュメント', 'document', 'documentation', '文書', '資料作成', 'wiki'],
    'サポート・対応': ['サポート', 'support', '問い合わせ', 'inquiry', '対応', '障害対応', 'incident'],
    '面接・採用': ['面接', 'interview', '採用', 'recruiting', 'hiring', 'カジュアル面談'],
    '社内イベント': ['全社', 'all hands', '懇親会', '歓迎会', '送別会', 'オフサイト', 'offsite', 'ランチ', 'lunch', '忘年会', '新年会'],
    '休暇・プライベート': ['休暇', '休み', '有給', 'PTO', 'vacation', 'holiday', '休憩', 'block', 'ブロック', 'focus time'],
}


def categorize_event(title, description=''):
    """イベントを業務カテゴリに分類"""
    text = f"{title} {description}".lower()
    for category, keywords in CATEGORIES.items():
        for keyword in keywords:
            if keyword.lower() in text:
                return category
    return 'その他'


def parse_ics_file(file_content, days=30):
    """ICSファイルをパースしてイベントリストを返す"""
    cal = Calendar.from_ical(file_content)
    events = []

    # 分析対象期間
    now = datetime.now()
    start_range = now - timedelta(days=days)
    end_range = now

    for component in cal.walk():
        if component.name != 'VEVENT':
            continue

        # タイトル
        title = str(component.get('summary', '（タイトルなし）'))
        description = str(component.get('description', '')) if component.get('description') else ''

        # 開始・終了時刻
        dtstart = component.get('dtstart')
        dtend = component.get('dtend')

        if not dtstart:
            continue

        start_dt = dtstart.dt
        end_dt = dtend.dt if dtend else start_dt

        # date型の場合（終日イベント）はスキップ
        if not isinstance(start_dt, datetime):
            continue

        # タイムゾーン対応
        if start_dt.tzinfo:
            start_dt = start_dt.replace(tzinfo=None)
        if end_dt.tzinfo:
            end_dt = end_dt.replace(tzinfo=None)

        # 期間内かチェック
        if start_dt < start_range or start_dt > end_range:
            continue

        # 所要時間（時間）
        duration_hours = (end_dt - start_dt).total_seconds() / 3600

        # 異常値をスキップ（24時間以上、0以下）
        if duration_hours <= 0 or duration_hours > 24:
            continue

        events.append({
            'title': title,
            'description': description,
            'start_time': start_dt,
            'end_time': end_dt,
            'duration_hours': duration_hours,
        })

    return events


def analyze_events(events):
    """イベントを分析"""
    if not events:
        return pd.DataFrame()

    data = []
    for event in events:
        data.append({
            'title': event['title'],
            'category': categorize_event(event['title'], event['description']),
            'start_time': event['start_time'],
            'duration_hours': event['duration_hours'],
            'date': event['start_time'].date(),
            'weekday': event['start_time'].strftime('%A'),
            'hour': event['start_time'].hour,
        })

    return pd.DataFrame(data)


def generate_report(df):
    """分析レポートを生成"""
    if df.empty:
        return {
            'total_events': 0,
            'total_hours': 0,
            'category_summary': [],
            'weekday_summary': [],
            'hourly_distribution': [],
            'top_events': [],
        }

    # カテゴリ別集計
    category_summary = df.groupby('category').agg({
        'duration_hours': ['sum', 'count']
    }).round(1)
    category_summary.columns = ['hours', 'count']
    category_summary = category_summary.sort_values('hours', ascending=False)

    total_hours = category_summary['hours'].sum()
    category_data = []
    for cat, row in category_summary.iterrows():
        percentage = (row['hours'] / total_hours * 100) if total_hours > 0 else 0
        category_data.append({
            'category': cat,
            'hours': round(row['hours'], 1),
            'count': int(row['count']),
            'percentage': round(percentage, 1)
        })

    # 曜日別集計
    weekday_order = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    weekday_jp = {'Monday': '月', 'Tuesday': '火', 'Wednesday': '水', 'Thursday': '木', 'Friday': '金', 'Saturday': '土', 'Sunday': '日'}

    weekday_summary = df.groupby('weekday')['duration_hours'].sum().round(1)
    weekday_data = []
    for day in weekday_order:
        hours = round(weekday_summary.get(day, 0), 1)
        weekday_data.append({
            'weekday': weekday_jp[day],
            'hours': hours
        })

    # 時間帯別分布
    hourly = df.groupby('hour')['title'].count()
    hourly_data = [{'hour': h, 'count': int(hourly.get(h, 0))} for h in range(24)]

    # よく出る予定
    top_events = df.groupby('title').agg({
        'duration_hours': 'sum',
        'category': 'first',
        'date': 'count'
    }).round(1)
    top_events.columns = ['hours', 'category', 'count']
    top_events = top_events.sort_values('count', ascending=False).head(10)

    top_events_data = []
    for title, row in top_events.iterrows():
        top_events_data.append({
            'title': title[:40] + '...' if len(title) > 40 else title,
            'hours': round(row['hours'], 1),
            'category': row['category'],
            'count': int(row['count'])
        })

    return {
        'total_events': len(df),
        'total_hours': round(total_hours, 1),
        'category_summary': category_data,
        'weekday_summary': weekday_data,
        'hourly_distribution': hourly_data,
        'top_events': top_events_data,
    }


# ============ ルート ============

@app.route('/')
def index():
    """トップページ"""
    return render_template('index.html')


@app.route('/api/analyze', methods=['POST'])
def api_analyze():
    """ICSファイルを分析するAPI"""
    if 'file' not in request.files:
        return jsonify({'error': 'ファイルがありません'}), 400

    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'ファイルが選択されていません'}), 400

    if not file.filename.endswith('.ics'):
        return jsonify({'error': 'ICSファイル(.ics)をアップロードしてください'}), 400

    days = request.form.get('days', 30, type=int)
    days = min(max(days, 7), 365)

    try:
        file_content = file.read()
        events = parse_ics_file(file_content, days)
        df = analyze_events(events)
        report_data = generate_report(df)
        report_data['days'] = days
        report_data['filename'] = file.filename

        return jsonify(report_data)

    except Exception as e:
        return jsonify({'error': f'ファイルの解析に失敗しました: {str(e)}'}), 500


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
