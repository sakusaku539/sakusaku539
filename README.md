# Calendar Analyzer

Googleカレンダーの予定を分析し、業務内容をわかりやすくレポートするWebアプリです。

## 機能

- **Googleログインで簡単連携** - アカウント認証だけですぐ使える
- **業務カテゴリ自動分類** - ミーティング、開発、レビューなど自動判定
- **グラフで可視化** - 円グラフ・棒グラフで時間配分を表示
- **曜日・時間帯分析** - いつ忙しいかパターンを把握
- **頻出予定の抽出** - よく出る予定をランキング表示

## クイックスタート

### 1. Google Cloud Console で OAuth 認証情報を作成

1. [Google Cloud Console](https://console.cloud.google.com) にアクセス
2. プロジェクトを作成
3. 「APIとサービス」→「ライブラリ」→「Google Calendar API」を有効化
4. 「APIとサービス」→「OAuth同意画面」を設定
   - ユーザータイプ: 外部
   - アプリ名を入力
   - テストユーザーに自分のGmailを追加
5. 「APIとサービス」→「認証情報」→「OAuth クライアント ID」を作成
   - アプリケーションの種類: **ウェブアプリケーション**
   - 承認済みリダイレクト URI: `http://localhost:5000/oauth/callback`
6. JSONをダウンロード

### 2. アプリをセットアップ

```bash
# 認証情報ファイルを配置
mv ~/Downloads/client_secret_*.json client_secret.json

# 依存パッケージをインストール
pip install -r requirements.txt

# アプリを起動
python app.py
```

### 3. ブラウザでアクセス

http://localhost:5000 を開き、「Googleでログイン」をクリック

## 使い方

1. トップページで「Googleでログイン」をクリック
2. Googleアカウントで認証を許可
3. 分析期間を選択（7日〜90日）
4. レポートが自動生成される

## 業務カテゴリ

予定タイトルから以下のカテゴリに自動分類されます：

| カテゴリ | 判定キーワード例 |
|---------|------------------|
| ミーティング | meeting, mtg, 会議, 打ち合わせ, 定例, 1on1 |
| 開発・実装 | 開発, coding, プログラミング, バグ修正 |
| レビュー | レビュー, review, PR, コードレビュー |
| 設計・企画 | 設計, design, 企画, アーキテクチャ |
| 調査・学習 | 調査, research, 学習, PoC |
| ドキュメント | ドキュメント, document, 資料作成 |
| サポート・対応 | サポート, 問い合わせ, 障害対応 |
| 面接・採用 | 面接, interview, 採用 |
| 社内イベント | 全社, 懇親会, ランチ |
| 休暇・プライベート | 休暇, 有給, PTO |

## 技術スタック

- **Backend**: Flask (Python)
- **Frontend**: Vanilla JS + Chart.js
- **認証**: Google OAuth 2.0
- **API**: Google Calendar API

## セキュリティ

- カレンダーデータは読み取り専用（変更不可）
- データはサーバーに保存されません
- セッションのみで認証情報を管理

## ライセンス

MIT License
