import { useState, useRef, useCallback } from 'react';
import { FileUpload } from './components/FileUpload';
import { AnalysisReport } from './components/AnalysisReport';
import { parseICS, readICSFile } from './utils/icsParser';
import { analyzeEvents } from './utils/analyzer';
import { exportToPdf } from './utils/pdfExport';
import type { AnalysisPeriod } from './types/event';
import type { AnalysisResult } from './types/analysis';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const reportRef = useRef<HTMLDivElement>(null);

  const handleFileSelect = useCallback(async (file: File, period: AnalysisPeriod) => {
    setIsLoading(true);
    setError(null);

    try {
      const content = await readICSFile(file);
      const events = parseICS(content, period);

      if (events.length === 0) {
        setError('指定された期間に予定が見つかりませんでした。期間を変更してお試しください。');
        setIsLoading(false);
        return;
      }

      const analysisResult = analyzeEvents(events);
      setResult(analysisResult);
    } catch (err) {
      console.error(err);
      setError('ファイルの解析に失敗しました。有効なICSファイルか確認してください。');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleReset = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  const handleDownloadPdf = useCallback(async () => {
    if (!reportRef.current) return;

    try {
      await exportToPdf(reportRef.current, 'working-style-report.pdf');
    } catch (err) {
      console.error(err);
      alert('PDFの生成に失敗しました');
    }
  }, []);

  // エラー表示
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="text-red-500 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">エラー</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={handleReset}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            戻る
          </button>
        </div>
      </div>
    );
  }

  // 結果画面
  if (result) {
    return (
      <AnalysisReport
        result={result}
        onReset={handleReset}
        onDownloadPdf={handleDownloadPdf}
        reportRef={reportRef}
      />
    );
  }

  // アップロード画面
  return <FileUpload onFileSelect={handleFileSelect} isLoading={isLoading} />;
}

export default App;
