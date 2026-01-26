#!/bin/bash

# 転職マッチ診断システム起動スクリプト

PORT=${1:-8080}
HOST="0.0.0.0"

echo "=========================================="
echo "  転職マッチ診断 - 3者評価システム"
echo "=========================================="
echo ""
echo "サーバーを起動しています..."
echo ""
echo "アクセスURL:"
echo "  http://localhost:${PORT}/job-match.html"
echo ""
echo "停止するには Ctrl+C を押してください"
echo "=========================================="
echo ""

cd "$(dirname "$0")"
python3 -m http.server ${PORT} --bind ${HOST}
