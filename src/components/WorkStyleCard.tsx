import type { WorkStyleType } from '../types/analysis';
import { WORK_STYLE_INFO } from '../types/analysis';

interface WorkStyleCardProps {
  type: WorkStyleType;
  weekendWorkRate: number;
}

export function WorkStyleCard({ type, weekendWorkRate }: WorkStyleCardProps) {
  const info = WORK_STYLE_INFO[type];

  return (
    <div
      className="rounded-xl shadow-md p-6 text-white"
      style={{ backgroundColor: info.color }}
    >
      <div className="text-center mb-4">
        <p className="text-sm opacity-80 mb-1">あなたの働き方タイプ</p>
        <h2 className="text-3xl font-bold">{info.label}</h2>
      </div>

      <p className="text-center text-lg opacity-90 mb-6">
        {info.description}
      </p>

      <div className="bg-white/20 rounded-lg p-4">
        <h4 className="font-medium mb-2">特徴</h4>
        <ul className="space-y-1">
          {info.characteristics.map((char, i) => (
            <li key={i} className="flex items-start gap-2 text-sm">
              <span className="mt-1">•</span>
              <span>{char}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 pt-4 border-t border-white/20">
        <div className="flex justify-between items-center">
          <span className="text-sm opacity-80">週末稼働率</span>
          <span className="font-bold">{weekendWorkRate.toFixed(1)}%</span>
        </div>
      </div>
    </div>
  );
}
