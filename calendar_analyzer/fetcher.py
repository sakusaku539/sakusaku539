"""カレンダーイベント取得モジュール"""

from datetime import datetime, timedelta
from typing import List, Dict, Any, Optional
from dateutil import parser as date_parser


def get_calendar_list(service) -> List[Dict[str, Any]]:
    """
    利用可能なカレンダー一覧を取得

    Args:
        service: Google Calendar APIサービスオブジェクト

    Returns:
        カレンダー情報のリスト
    """
    calendars = []
    page_token = None

    while True:
        calendar_list = service.calendarList().list(pageToken=page_token).execute()
        calendars.extend(calendar_list.get('items', []))
        page_token = calendar_list.get('nextPageToken')
        if not page_token:
            break

    return calendars


def fetch_events(
    service,
    calendar_id: str = 'primary',
    start_date: Optional[datetime] = None,
    end_date: Optional[datetime] = None,
    days: int = 30
) -> List[Dict[str, Any]]:
    """
    指定期間のカレンダーイベントを取得

    Args:
        service: Google Calendar APIサービスオブジェクト
        calendar_id: カレンダーID（デフォルト: primary）
        start_date: 開始日（指定しない場合はdays前から）
        end_date: 終了日（指定しない場合は今日まで）
        days: start_dateを指定しない場合の日数

    Returns:
        イベント情報のリスト
    """
    if end_date is None:
        end_date = datetime.now()
    if start_date is None:
        start_date = end_date - timedelta(days=days)

    # ISO形式に変換
    time_min = start_date.isoformat() + 'Z'
    time_max = end_date.isoformat() + 'Z'

    events = []
    page_token = None

    while True:
        events_result = service.events().list(
            calendarId=calendar_id,
            timeMin=time_min,
            timeMax=time_max,
            singleEvents=True,
            orderBy='startTime',
            pageToken=page_token
        ).execute()

        events.extend(events_result.get('items', []))
        page_token = events_result.get('nextPageToken')
        if not page_token:
            break

    return events


def parse_event(event: Dict[str, Any]) -> Dict[str, Any]:
    """
    イベントデータを解析して扱いやすい形式に変換

    Args:
        event: Google Calendar APIから取得したイベントデータ

    Returns:
        解析済みのイベントデータ
    """
    # 開始時刻の解析
    start = event.get('start', {})
    if 'dateTime' in start:
        start_time = date_parser.parse(start['dateTime'])
        is_all_day = False
    else:
        start_time = date_parser.parse(start.get('date', ''))
        is_all_day = True

    # 終了時刻の解析
    end = event.get('end', {})
    if 'dateTime' in end:
        end_time = date_parser.parse(end['dateTime'])
    else:
        end_time = date_parser.parse(end.get('date', ''))

    # 所要時間の計算（分単位）
    duration_minutes = (end_time - start_time).total_seconds() / 60

    return {
        'id': event.get('id'),
        'title': event.get('summary', '（タイトルなし）'),
        'description': event.get('description', ''),
        'start_time': start_time,
        'end_time': end_time,
        'duration_minutes': duration_minutes,
        'is_all_day': is_all_day,
        'location': event.get('location', ''),
        'attendees': [a.get('email', '') for a in event.get('attendees', [])],
        'organizer': event.get('organizer', {}).get('email', ''),
        'status': event.get('status', ''),
        'recurring': 'recurringEventId' in event,
    }


def fetch_and_parse_events(
    service,
    calendar_id: str = 'primary',
    start_date: Optional[datetime] = None,
    end_date: Optional[datetime] = None,
    days: int = 30
) -> List[Dict[str, Any]]:
    """
    イベントを取得して解析済みの形式で返す

    Args:
        service: Google Calendar APIサービスオブジェクト
        calendar_id: カレンダーID
        start_date: 開始日
        end_date: 終了日
        days: 期間（日数）

    Returns:
        解析済みイベントのリスト
    """
    events = fetch_events(service, calendar_id, start_date, end_date, days)
    return [parse_event(event) for event in events]
