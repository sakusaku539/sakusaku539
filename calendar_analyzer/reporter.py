"""レポート生成モジュール"""

import os
from datetime import datetime
from pathlib import Path
from typing import Optional
import pandas as pd
from tabulate import tabulate
import matplotlib.pyplot as plt
import matplotlib

# 日本語フォントの設定
matplotlib.rcParams['font.family'] = ['DejaVu Sans', 'Hiragino Sans', 'Yu Gothic', 'Meiryo', 'sans-serif']


class ReportGenerator:
    """レポート生成クラス"""

    def __init__(self, output_dir: str = None):
        """
        初期化

        Args:
            output_dir: 出力ディレクトリ
        """
        if output_dir is None:
            output_dir = Path.cwd() / 'reports'
        self.output_dir = Path(output_dir)
        self.output_dir.mkdir(parents=True, exist_ok=True)

    def generate_text_report(
        self,
        df: pd.DataFrame,
        category_summary: pd.DataFrame,
        date_summary: pd.DataFrame,
        weekday_summary: pd.DataFrame,
        recurring_summary: pd.DataFrame,
        start_date: datetime,
        end_date: datetime
    ) -> str:
        """
        テキスト形式のレポートを生成

        Args:
            df: 分析済みデータ
            category_summary: カテゴリ別集計
            date_summary: 日別集計
            weekday_summary: 曜日別集計
            recurring_summary: 定期予定集計
            start_date: 分析開始日
            end_date: 分析終了日

        Returns:
            レポートテキスト
        """
        report = []
        report.append("=" * 60)
        report.append("📅 Google Calendar 業務分析レポート")
        report.append("=" * 60)
        report.append("")
        report.append(f"分析期間: {start_date.strftime('%Y-%m-%d')} 〜 {end_date.strftime('%Y-%m-%d')}")
        report.append(f"総予定数: {len(df)} 件")
        report.append(f"総稼働時間: {df['duration_hours'].sum():.1f} 時間")
        report.append("")

        # カテゴリ別集計
        report.append("-" * 60)
        report.append("📊 業務カテゴリ別 時間配分")
        report.append("-" * 60)
        if not category_summary.empty:
            report.append(tabulate(
                category_summary,
                headers='keys',
                tablefmt='simple',
                showindex=True
            ))
        report.append("")

        # 曜日別集計
        report.append("-" * 60)
        report.append("📆 曜日別 予定状況")
        report.append("-" * 60)
        if not weekday_summary.empty:
            report.append(tabulate(
                weekday_summary,
                headers='keys',
                tablefmt='simple',
                showindex=True
            ))
        report.append("")

        # 定期予定
        report.append("-" * 60)
        report.append("🔄 頻出する定期予定 (Top 10)")
        report.append("-" * 60)
        if not recurring_summary.empty:
            report.append(tabulate(
                recurring_summary,
                headers='keys',
                tablefmt='simple',
                showindex=True
            ))
        else:
            report.append("定期予定はありません")
        report.append("")

        # 日別詳細（最新10日間）
        report.append("-" * 60)
        report.append("📋 日別予定数 (最新10日間)")
        report.append("-" * 60)
        if not date_summary.empty:
            recent_dates = date_summary.tail(10)
            report.append(tabulate(
                recent_dates,
                headers='keys',
                tablefmt='simple',
                showindex=True
            ))
        report.append("")

        report.append("=" * 60)
        report.append(f"レポート生成日時: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
        report.append("=" * 60)

        return '\n'.join(report)

    def save_text_report(self, report: str, filename: str = None) -> Path:
        """
        テキストレポートをファイルに保存

        Args:
            report: レポートテキスト
            filename: ファイル名

        Returns:
            保存先のパス
        """
        if filename is None:
            filename = f"calendar_report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.txt"

        filepath = self.output_dir / filename
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(report)

        return filepath

    def save_csv_report(self, df: pd.DataFrame, filename: str = None) -> Path:
        """
        詳細データをCSVに保存

        Args:
            df: 分析済みデータ
            filename: ファイル名

        Returns:
            保存先のパス
        """
        if filename is None:
            filename = f"calendar_data_{datetime.now().strftime('%Y%m%d_%H%M%S')}.csv"

        filepath = self.output_dir / filename
        df.to_csv(filepath, index=False, encoding='utf-8-sig')

        return filepath

    def generate_charts(
        self,
        category_summary: pd.DataFrame,
        weekday_summary: pd.DataFrame,
        time_distribution: dict,
        filename_prefix: str = None
    ) -> list:
        """
        分析チャートを生成

        Args:
            category_summary: カテゴリ別集計
            weekday_summary: 曜日別集計
            time_distribution: 時間帯別分布
            filename_prefix: ファイル名のプレフィックス

        Returns:
            保存されたファイルパスのリスト
        """
        if filename_prefix is None:
            filename_prefix = f"chart_{datetime.now().strftime('%Y%m%d_%H%M%S')}"

        saved_files = []

        # 1. カテゴリ別円グラフ
        if not category_summary.empty:
            fig, ax = plt.subplots(figsize=(10, 8))

            hours = category_summary['合計時間(h)']
            labels = [f"{idx}\n({h:.1f}h)" for idx, h in zip(category_summary.index, hours)]

            colors = plt.cm.Set3(range(len(hours)))
            wedges, texts, autotexts = ax.pie(
                hours,
                labels=labels,
                autopct='%1.1f%%',
                colors=colors,
                startangle=90
            )

            ax.set_title('業務カテゴリ別 時間配分', fontsize=14, fontweight='bold')

            filepath = self.output_dir / f"{filename_prefix}_category_pie.png"
            plt.tight_layout()
            plt.savefig(filepath, dpi=150, bbox_inches='tight')
            plt.close()
            saved_files.append(filepath)

        # 2. 曜日別棒グラフ
        if not weekday_summary.empty:
            fig, ax = plt.subplots(figsize=(10, 6))

            weekdays_jp = {
                'Monday': '月', 'Tuesday': '火', 'Wednesday': '水',
                'Thursday': '木', 'Friday': '金', 'Saturday': '土', 'Sunday': '日'
            }

            x_labels = [weekdays_jp.get(d, d) for d in weekday_summary.index]
            x = range(len(x_labels))

            ax.bar(x, weekday_summary['合計時間(h)'], color='steelblue', alpha=0.8)
            ax.set_xticks(x)
            ax.set_xticklabels(x_labels)
            ax.set_xlabel('曜日')
            ax.set_ylabel('合計時間 (時間)')
            ax.set_title('曜日別 稼働時間', fontsize=14, fontweight='bold')

            for i, v in enumerate(weekday_summary['合計時間(h)']):
                ax.text(i, v + 0.1, f'{v:.1f}h', ha='center', va='bottom')

            filepath = self.output_dir / f"{filename_prefix}_weekday_bar.png"
            plt.tight_layout()
            plt.savefig(filepath, dpi=150, bbox_inches='tight')
            plt.close()
            saved_files.append(filepath)

        # 3. 時間帯別分布
        if time_distribution:
            fig, ax = plt.subplots(figsize=(12, 6))

            hours = list(range(24))
            counts = [time_distribution.get(h, 0) for h in hours]

            ax.bar(hours, counts, color='coral', alpha=0.8)
            ax.set_xticks(hours)
            ax.set_xticklabels([f'{h}:00' for h in hours], rotation=45, ha='right')
            ax.set_xlabel('開始時間')
            ax.set_ylabel('予定数')
            ax.set_title('時間帯別 予定分布', fontsize=14, fontweight='bold')

            filepath = self.output_dir / f"{filename_prefix}_time_distribution.png"
            plt.tight_layout()
            plt.savefig(filepath, dpi=150, bbox_inches='tight')
            plt.close()
            saved_files.append(filepath)

        return saved_files

    def generate_full_report(
        self,
        df: pd.DataFrame,
        category_summary: pd.DataFrame,
        date_summary: pd.DataFrame,
        weekday_summary: pd.DataFrame,
        recurring_summary: pd.DataFrame,
        time_distribution: dict,
        start_date: datetime,
        end_date: datetime,
        save_csv: bool = True,
        save_charts: bool = True
    ) -> dict:
        """
        完全なレポートを生成（テキスト、CSV、チャート）

        Args:
            df: 分析済みデータ
            category_summary: カテゴリ別集計
            date_summary: 日別集計
            weekday_summary: 曜日別集計
            recurring_summary: 定期予定集計
            time_distribution: 時間帯別分布
            start_date: 分析開始日
            end_date: 分析終了日
            save_csv: CSVを保存するか
            save_charts: チャートを保存するか

        Returns:
            生成されたファイルパスの辞書
        """
        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
        result = {'files': []}

        # テキストレポート
        text_report = self.generate_text_report(
            df, category_summary, date_summary,
            weekday_summary, recurring_summary,
            start_date, end_date
        )
        result['text_report'] = text_report

        text_file = self.save_text_report(text_report, f"report_{timestamp}.txt")
        result['files'].append(str(text_file))

        # CSV
        if save_csv:
            csv_file = self.save_csv_report(df, f"data_{timestamp}.csv")
            result['files'].append(str(csv_file))

        # チャート
        if save_charts:
            chart_files = self.generate_charts(
                category_summary, weekday_summary,
                time_distribution, f"chart_{timestamp}"
            )
            result['files'].extend([str(f) for f in chart_files])

        return result
