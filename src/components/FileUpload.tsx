import { useState, useCallback, useRef } from 'react';
import type { AnalysisPeriod } from '../types/event';

interface FileUploadProps {
  onFileSelect: (file: File, period: AnalysisPeriod) => void;
  isLoading: boolean;
}

export function FileUpload({ onFileSelect, isLoading }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [period, setPeriod] = useState<AnalysisPeriod>(30);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file && file.name.endsWith('.ics')) {
      setSelectedFile(file);
    } else {
      alert('ICSファイル（.ics）を選択してください');
    }
  }, []);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  }, []);

  const handleAnalyze = () => {
    if (selectedFile) {
      onFileSelect(selectedFile, period);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-lg w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            ノンミスマッチ
          </h1>
          <p className="text-gray-600">
            カレンダーデータから働き方を分析します
          </p>
        </div>

        {/* ドラッグ&ドロップエリア */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`
            border-2 border-dashed rounded-xl p-8 text-center cursor-pointer
            transition-all duration-200
            ${isDragging
              ? 'border-blue-500 bg-blue-50'
              : selectedFile
                ? 'border-green-500 bg-green-50'
                : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
            }
          `}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".ics"
            onChange={handleFileChange}
            className="hidden"
          />

          {selectedFile ? (
            <div>
              <div className="text-green-500 mb-2">
                <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-gray-800 font-medium">{selectedFile.name}</p>
              <p className="text-gray-500 text-sm mt-1">
                クリックして別のファイルを選択
              </p>
            </div>
          ) : (
            <div>
              <div className="text-gray-400 mb-2">
                <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <p className="text-gray-600 font-medium">
                ICSファイルをドラッグ&ドロップ
              </p>
              <p className="text-gray-400 text-sm mt-1">
                または、クリックしてファイルを選択
              </p>
            </div>
          )}
        </div>

        {/* 分析期間選択 */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            分析期間
          </label>
          <div className="grid grid-cols-4 gap-2">
            {([30, 60, 90, 'all'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`
                  py-2 px-3 rounded-lg text-sm font-medium transition-all
                  ${period === p
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }
                `}
              >
                {p === 'all' ? '全期間' : `${p}日`}
              </button>
            ))}
          </div>
        </div>

        {/* 分析開始ボタン */}
        <button
          onClick={handleAnalyze}
          disabled={!selectedFile || isLoading}
          className={`
            w-full mt-6 py-3 px-4 rounded-xl font-medium text-white
            transition-all duration-200
            ${selectedFile && !isLoading
              ? 'bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl'
              : 'bg-gray-300 cursor-not-allowed'
            }
          `}
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              分析中...
            </span>
          ) : (
            '分析開始'
          )}
        </button>

        {/* 説明 */}
        <div className="mt-6 p-4 bg-gray-50 rounded-xl">
          <h3 className="text-sm font-medium text-gray-700 mb-2">
            ICSファイルの取得方法
          </h3>
          <ol className="text-xs text-gray-500 space-y-1">
            <li>1. Googleカレンダーを開く</li>
            <li>2. 設定 → マイカレンダーの設定</li>
            <li>3. 「カレンダーをエクスポート」をクリック</li>
            <li>4. ダウンロードした.icsファイルを選択</li>
          </ol>
          <p className="text-xs text-blue-600 mt-2">
            ※ データはブラウザ内でのみ処理され、サーバーには送信されません
          </p>
        </div>
      </div>
    </div>
  );
}
