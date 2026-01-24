"""
Google Calendar 業務分析 Web アプリケーション
"""

import os
import json
from datetime import datetime, timedelta
from functools import wraps

from flask import Flask, redirect, url_for, session, request, render_template, jsonify
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import Flow
from googleapiclient.discovery import build
from dateutil import parser as date_parser
import pandas as pd

# 開発時はHTTPSを無効化（本番では削除すること）
os.environ['OAUTHLIB_INSECURE_TRANSPORT'] = '1'

app = Flask(__name__)
app.secret_key = os.environ.get('SECRET_KEY', 'your-secret-key-change-in-production')

# Google OAuth設定
SCOPES = ['https://www.googleapis.com/auth/calendar.readonly']
CLIENT_SECRETS_FILE = 'client_secret.json'

# 業務カテゴリ定義
CATEGORIES = {
    'ミーティング': ['meeting', 'mtg', 'ミーティング', '会議', '打ち合わせ', '打合せ', '定例', 'sync', 'standup', '朝会', '1on1', '1:1'],
    '開発・実装': ['開発', '実装', 'コーディング', 'coding', 'development', 'dev', 'プログラミング', 'バグ修正', 'bug fix', 'feature'],
    'レビュー': ['レビュー', 'review', 'PR', 'pull request', 'コードレビュー', 'code review'],
    '設計・企画': ['設計', 'design', '企画', 'planning', 'アーキテクチャ', 'architecture', '要件定義', 'spec', '仕様'],
    '調査・学習': ['調査', 'research', '学習', 'learning', '勉強', 'study', '検証', 'PoC', 'spike'],
    'ドキュメント': ['ドキュメント', 'document', 'documentation', '文書', '資料作成', 'wiki'],
    'サポート・対応': ['サポート', 'support', '問い合わせ', 'inquiry', '対応', '障害対応', 'incident'],
    '面接・採用': ['面接', 'interview', '採用', 'recruiting', 'hiring', 'カジュアル面談'],
    '社内イベント': ['全社', 'all hands', '懇親会', '歓迎会', '送別会', 'オフサイト', 'offsite', 'ランチ', 'lunch'],
    '休暇・プライベート': ['休暇', '休み', '有給', 'PTO', 'vacation', 'holiday', '休憩', 'block', 'ブロック'],
}


def login_required(f):
    """ログイン必須デコレータ"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'credentials' not in session:
            return redirect(url_for('login'))
        return f(*args, **kwargs)
    return decorated_function


def get_calendar_service():
    """Google Calendar API サービスを取得"""
    credentials = Credentials(**session['credentials'])
    return build('calendar', 'v3', credentials=credentials)


def categorize_event(title, description=''):
    """イベントを業務カテゴリに分類"""
    text = f"{title} {description}".lower()
    for category, keywords in CATEGORIES.items():
        for keyword in keywords:
            if keyword.lower() in text:
                return category
    return 'その他'


def fetch_events(service, days=30):
    """カレンダーイベントを取得"""
    now = datetime.utcnow()
    time_min = (now - timedelta(days=days)).isoformat() + 'Z'
    time_max = now.isoformat() + 'Z'

    events = []
    page_token = None

    while True:
        result = service.events().list(
            calendarId='primary',
            timeMin=time_min,
            timeMax=time_max,
            singleEvents=True,
            orderBy='startTime',
            pageToken=page_token
        ).execute()

        events.extend(result.get('items', []))
        page_token = result.get('nextPageToken')
        if not page_token:
            break

    return events


def analyze_events(events):
    """イベントを分析"""
    data = []

    for event in events:
        title = event.get('summary', '（タイトルなし）')
        description = event.get('description', '')

        # 開始・終了時刻
        start = event.get('start', {})
        end = event.get('end', {})

        if 'dateTime' in start:
            start_time = date_parser.parse(start['dateTime'])
            end_time = date_parser.parse(end['dateTime'])
            is_all_day = False
        else:
            start_time = date_parser.parse(start.get('date', ''))
            end_time = date_parser.parse(end.get('date', ''))
            is_all_day = True

        # 所要時間（時間）
        duration_hours = (end_time - start_time).total_seconds() / 3600

        # 終日イベントは除外（または8時間として計算）
        if is_all_day:
            continue

        data.append({
            'title': title,
            'category': categorize_event(title, description),
            'start_time': start_time,
            'duration_hours': duration_hours,
            'date': start_time.date(),
            'weekday': start_time.strftime('%A'),
            'hour': start_time.hour,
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
        if day in weekday_summary.index:
            weekday_data.append({
                'weekday': weekday_jp[day],
                'hours': round(weekday_summary[day], 1)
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
    logged_in = 'credentials' in session
    return render_template('index.html', logged_in=logged_in)


@app.route('/login')
def login():
    """Google OAuth ログイン"""
    if not os.path.exists(CLIENT_SECRETS_FILE):
        return render_template('error.html',
            message='client_secret.json が見つかりません。Google Cloud Console から OAuth クライアント認証情報をダウンロードしてください。')

    flow = Flow.from_client_secrets_file(
        CLIENT_SECRETS_FILE,
        scopes=SCOPES,
        redirect_uri=url_for('oauth_callback', _external=True)
    )
    authorization_url, state = flow.authorization_url(
        access_type='offline',
        include_granted_scopes='true',
        prompt='consent'
    )
    session['state'] = state
    return redirect(authorization_url)


@app.route('/oauth/callback')
def oauth_callback():
    """OAuth コールバック"""
    if not os.path.exists(CLIENT_SECRETS_FILE):
        return redirect(url_for('index'))

    flow = Flow.from_client_secrets_file(
        CLIENT_SECRETS_FILE,
        scopes=SCOPES,
        redirect_uri=url_for('oauth_callback', _external=True)
    )
    flow.fetch_token(authorization_response=request.url)

    credentials = flow.credentials
    session['credentials'] = {
        'token': credentials.token,
        'refresh_token': credentials.refresh_token,
        'token_uri': credentials.token_uri,
        'client_id': credentials.client_id,
        'client_secret': credentials.client_secret,
        'scopes': credentials.scopes
    }

    return redirect(url_for('report'))


@app.route('/logout')
def logout():
    """ログアウト"""
    session.clear()
    return redirect(url_for('index'))


@app.route('/report')
@login_required
def report():
    """レポートページ"""
    return render_template('report.html')


@app.route('/api/analyze')
@login_required
def api_analyze():
    """分析API"""
    days = request.args.get('days', 30, type=int)
    days = min(max(days, 7), 365)  # 7〜365日に制限

    try:
        service = get_calendar_service()
        events = fetch_events(service, days)
        df = analyze_events(events)
        report_data = generate_report(df)
        report_data['days'] = days

        return jsonify(report_data)

    except Exception as e:
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':
    app.run(debug=True, port=5000)
