# Google Calendar 業務分析ツール

Googleカレンダーの予定を分析し、どのような業務にどれだけ時間を費やしているかをレポートするツールです。

## 機能

- カレンダーイベントの自動分類（ミーティング、開発、レビューなど）
- カテゴリ別の時間配分レポート
- 曜日別・時間帯別の分析
- 定期予定の抽出
- テキスト、CSV、グラフ形式での出力

## セットアップ

### 1. 依存パッケージのインストール

```bash
pip install -r requirements.txt
```

### 2. Google Cloud Console での設定

1. [Google Cloud Console](https://console.cloud.google.com) にアクセス
2. 新しいプロジェクトを作成（または既存のプロジェクトを選択）
3. 「APIとサービス」→「ライブラリ」から **Google Calendar API** を有効化
4. 「APIとサービス」→「認証情報」→「認証情報を作成」→「OAuth クライアント ID」を選択
5. アプリケーションの種類は「デスクトップアプリ」を選択
6. 認証情報をダウンロードし、`~/.calendar_analyzer/credentials.json` に配置

### 3. 認証の実行

```bash
python main.py setup
```

ブラウザが開き、Googleアカウントでの認証が求められます。認証後、トークンが自動保存されます。

## 使い方

### 基本的な分析（過去30日間）

```bash
python main.py analyze
```

### 期間を指定して分析

```bash
# 過去90日間を分析
python main.py analyze --days 90

# 特定期間を分析
python main.py analyze --start-date 2025-01-01 --end-date 2025-01-31
```

### 出力オプション

```bash
# チャートなしで出力
python main.py analyze --no-charts

# CSVなしで出力
python main.py analyze --no-csv

# 出力ディレクトリを指定
python main.py analyze --output-dir ./my_reports
```

### その他のコマンド

```bash
# 利用可能なカレンダー一覧を表示
python main.py calendars

# 業務カテゴリとキーワードを確認
python main.py categories
```

## 出力例

### テキストレポート

```
============================================================
📅 Google Calendar 業務分析レポート
============================================================

分析期間: 2025-01-01 〜 2025-01-31
総予定数: 150 件
総稼働時間: 120.5 時間

------------------------------------------------------------
📊 業務カテゴリ別 時間配分
------------------------------------------------------------
カテゴリ      合計時間(h)  平均時間(h)  件数  平均参加者数  割合(%)
ミーティング    45.0        1.0        45      4.2        37.3
開発・実装      30.5        2.0        15      1.0        25.3
レビュー        15.0        0.5        30      2.0        12.4
...
```

### 生成されるファイル

- `report_YYYYMMDD_HHMMSS.txt` - テキスト形式のレポート
- `data_YYYYMMDD_HHMMSS.csv` - 詳細データ（Excel等で開ける）
- `chart_*_category_pie.png` - カテゴリ別円グラフ
- `chart_*_weekday_bar.png` - 曜日別棒グラフ
- `chart_*_time_distribution.png` - 時間帯別分布

## 業務カテゴリ

デフォルトで以下のカテゴリに自動分類されます：

| カテゴリ | キーワード例 |
|---------|-------------|
| ミーティング | meeting, mtg, 会議, 打ち合わせ, 定例, 1on1 |
| 開発・実装 | 開発, coding, プログラミング, バグ修正 |
| レビュー | レビュー, review, PR, コードレビュー |
| 設計・企画 | 設計, design, 企画, アーキテクチャ |
| 調査・学習 | 調査, research, 学習, PoC |
| ドキュメント | ドキュメント, document, 資料作成 |
| サポート・対応 | サポート, 問い合わせ, 障害対応 |
| 面接・採用 | 面接, interview, 採用 |
| 社内イベント | 全社, 懇親会, ランチ |
| 休暇・休憩 | 休暇, 有給, PTO |

## ライセンス

MIT License
