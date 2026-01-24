#!/usr/bin/env python3
"""
Google Calendar 業務分析ツール

Googleカレンダーの予定を分析し、業務内容のレポートを生成します。
"""

import sys
from datetime import datetime, timedelta
from pathlib import Path

import click

from calendar_analyzer.auth import get_calendar_service, get_credentials_dir
from calendar_analyzer.fetcher import fetch_and_parse_events, get_calendar_list
from calendar_analyzer.analyzer import WorkAnalyzer
from calendar_analyzer.reporter import ReportGenerator


@click.group()
@click.version_option(version='1.0.0')
def cli():
    """Google Calendar 業務分析ツール"""
    pass


@cli.command()
@click.option('--credentials', '-c', type=click.Path(exists=True),
              help='OAuth認証情報ファイル (credentials.json) のパス')
def setup(credentials):
    """
    Google Calendar APIの認証設定を行う

    初回実行時はブラウザが開き、Googleアカウントでの認証が求められます。
    """
    click.echo("🔐 Google Calendar API 認証設定を開始します...")

    try:
        service = get_calendar_service(credentials)
        click.echo("✅ 認証に成功しました！")

        # カレンダー一覧を表示
        calendars = get_calendar_list(service)
        click.echo(f"\n📅 利用可能なカレンダー ({len(calendars)}件):")
        for cal in calendars[:10]:
            primary = " (メイン)" if cal.get('primary') else ""
            click.echo(f"  - {cal.get('summary', 'Unnamed')}{primary}")
        if len(calendars) > 10:
            click.echo(f"  ... 他 {len(calendars) - 10} 件")

    except FileNotFoundError as e:
        click.echo(f"❌ エラー: {e}", err=True)
        click.echo("\n📝 セットアップ手順:", err=True)
        click.echo("1. Google Cloud Console (https://console.cloud.google.com) にアクセス", err=True)
        click.echo("2. プロジェクトを作成し、Google Calendar API を有効化", err=True)
        click.echo("3. OAuth 2.0 クライアント ID を作成 (デスクトップアプリ)", err=True)
        click.echo(f"4. 認証情報をダウンロードし、{get_credentials_dir() / 'credentials.json'} に配置", err=True)
        sys.exit(1)
    except Exception as e:
        click.echo(f"❌ 認証エラー: {e}", err=True)
        sys.exit(1)


@cli.command()
@click.option('--days', '-d', default=30, help='分析期間（日数）。デフォルト: 30日')
@click.option('--start-date', '-s', type=click.DateTime(formats=['%Y-%m-%d']),
              help='開始日 (YYYY-MM-DD形式)')
@click.option('--end-date', '-e', type=click.DateTime(formats=['%Y-%m-%d']),
              help='終了日 (YYYY-MM-DD形式)')
@click.option('--calendar-id', default='primary', help='カレンダーID。デフォルト: primary')
@click.option('--output-dir', '-o', type=click.Path(),
              help='出力ディレクトリ。デフォルト: ./reports')
@click.option('--no-csv', is_flag=True, help='CSV出力をスキップ')
@click.option('--no-charts', is_flag=True, help='チャート出力をスキップ')
@click.option('--credentials', '-c', type=click.Path(exists=True),
              help='OAuth認証情報ファイルのパス')
def analyze(days, start_date, end_date, calendar_id, output_dir, no_csv, no_charts, credentials):
    """
    カレンダーを分析してレポートを生成

    例:
      # 過去30日間を分析
      python main.py analyze

      # 過去90日間を分析
      python main.py analyze --days 90

      # 特定期間を分析
      python main.py analyze --start-date 2025-01-01 --end-date 2025-01-31
    """
    click.echo("📊 Google Calendar 業務分析を開始します...")

    try:
        # 認証
        click.echo("🔐 認証中...")
        service = get_calendar_service(credentials)

        # 期間の設定
        if end_date is None:
            end_date = datetime.now()
        if start_date is None:
            start_date = end_date - timedelta(days=days)

        click.echo(f"📅 分析期間: {start_date.strftime('%Y-%m-%d')} 〜 {end_date.strftime('%Y-%m-%d')}")

        # イベント取得
        click.echo("📥 カレンダーイベントを取得中...")
        events = fetch_and_parse_events(service, calendar_id, start_date, end_date)
        click.echo(f"   {len(events)} 件のイベントを取得しました")

        if not events:
            click.echo("⚠️  指定期間にイベントが見つかりませんでした")
            return

        # 分析
        click.echo("🔍 業務内容を分析中...")
        analyzer = WorkAnalyzer()
        df = analyzer.analyze_events(events)

        category_summary = analyzer.get_summary_by_category(df)
        date_summary = analyzer.get_summary_by_date(df)
        weekday_summary = analyzer.get_summary_by_weekday(df)
        recurring_summary = analyzer.get_top_recurring_events(df)
        time_distribution = analyzer.get_time_distribution(df)

        # レポート生成
        click.echo("📝 レポートを生成中...")
        reporter = ReportGenerator(output_dir)

        result = reporter.generate_full_report(
            df=df,
            category_summary=category_summary,
            date_summary=date_summary,
            weekday_summary=weekday_summary,
            recurring_summary=recurring_summary,
            time_distribution=time_distribution,
            start_date=start_date,
            end_date=end_date,
            save_csv=not no_csv,
            save_charts=not no_charts
        )

        # 結果表示
        click.echo("\n" + "=" * 60)
        click.echo(result['text_report'])

        click.echo("\n✅ レポート生成完了！")
        click.echo("\n📁 出力ファイル:")
        for filepath in result['files']:
            click.echo(f"   - {filepath}")

    except FileNotFoundError as e:
        click.echo(f"❌ エラー: {e}", err=True)
        click.echo("ヒント: 先に 'python main.py setup' を実行してください", err=True)
        sys.exit(1)
    except Exception as e:
        click.echo(f"❌ エラー: {e}", err=True)
        import traceback
        traceback.print_exc()
        sys.exit(1)


@cli.command()
@click.option('--credentials', '-c', type=click.Path(exists=True),
              help='OAuth認証情報ファイルのパス')
def calendars(credentials):
    """
    利用可能なカレンダー一覧を表示
    """
    try:
        service = get_calendar_service(credentials)
        calendar_list = get_calendar_list(service)

        click.echo(f"\n📅 利用可能なカレンダー ({len(calendar_list)}件):\n")

        for cal in calendar_list:
            primary = " ⭐" if cal.get('primary') else ""
            access_role = cal.get('accessRole', 'unknown')
            click.echo(f"  ID: {cal.get('id')}")
            click.echo(f"  名前: {cal.get('summary', 'Unnamed')}{primary}")
            click.echo(f"  権限: {access_role}")
            click.echo("")

    except Exception as e:
        click.echo(f"❌ エラー: {e}", err=True)
        sys.exit(1)


@cli.command()
def categories():
    """
    業務カテゴリとキーワード一覧を表示
    """
    from calendar_analyzer.analyzer import DEFAULT_CATEGORIES

    click.echo("\n📋 業務カテゴリとキーワード一覧:\n")

    for category, keywords in DEFAULT_CATEGORIES.items():
        click.echo(f"【{category}】")
        click.echo(f"  キーワード: {', '.join(keywords[:5])}")
        if len(keywords) > 5:
            click.echo(f"             ... 他 {len(keywords) - 5} 件")
        click.echo("")


if __name__ == '__main__':
    cli()
