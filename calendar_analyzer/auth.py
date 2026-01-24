"""Google Calendar API認証モジュール"""

import os
from pathlib import Path
from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build

# Google Calendar APIのスコープ（読み取り専用）
SCOPES = ['https://www.googleapis.com/auth/calendar.readonly']

# 認証情報の保存先
DEFAULT_CREDENTIALS_PATH = Path.home() / '.calendar_analyzer'
TOKEN_FILE = 'token.json'
CREDENTIALS_FILE = 'credentials.json'


def get_credentials_dir() -> Path:
    """認証情報ディレクトリを取得・作成"""
    credentials_dir = DEFAULT_CREDENTIALS_PATH
    credentials_dir.mkdir(exist_ok=True)
    return credentials_dir


def authenticate(credentials_file: str = None) -> Credentials:
    """
    Google Calendar APIの認証を行う

    Args:
        credentials_file: OAuth2クライアント認証情報ファイルのパス
                         （Google Cloud Consoleからダウンロード）

    Returns:
        認証済みのCredentialsオブジェクト
    """
    creds = None
    credentials_dir = get_credentials_dir()
    token_path = credentials_dir / TOKEN_FILE

    # 既存のトークンがあれば読み込む
    if token_path.exists():
        creds = Credentials.from_authorized_user_file(str(token_path), SCOPES)

    # 有効な認証情報がない場合は再認証
    if not creds or not creds.valid:
        if creds and creds.expired and creds.refresh_token:
            creds.refresh(Request())
        else:
            if credentials_file is None:
                credentials_file = credentials_dir / CREDENTIALS_FILE

            if not Path(credentials_file).exists():
                raise FileNotFoundError(
                    f"認証情報ファイルが見つかりません: {credentials_file}\n"
                    "Google Cloud Consoleから OAuth 2.0 クライアント認証情報を"
                    f"ダウンロードし、{credentials_dir / CREDENTIALS_FILE} に配置してください。"
                )

            flow = InstalledAppFlow.from_client_secrets_file(
                str(credentials_file), SCOPES
            )
            creds = flow.run_local_server(port=0)

        # トークンを保存
        with open(token_path, 'w') as token:
            token.write(creds.to_json())

    return creds


def get_calendar_service(credentials_file: str = None):
    """
    Google Calendar APIサービスオブジェクトを取得

    Args:
        credentials_file: OAuth2クライアント認証情報ファイルのパス

    Returns:
        Google Calendar APIサービスオブジェクト
    """
    creds = authenticate(credentials_file)
    service = build('calendar', 'v3', credentials=creds)
    return service
