import type { HourlyDistribution } from '../types/analysis';

interface HourlyChartProps {
  data: HourlyDistribution[];
}

export function HourlyChart({ data }: HourlyChartProps) {
  const maxCount = Math.max(...data.map((d) => d.eventCount), 1);

  // 仕事時間帯のみ表示（6時〜23時）
  const workHours = data.filter((d) => d.hour >= 6 && d.hour <= 23);

  const getIntensity = (count: number): string => {
    if (count === 0) return 'bg-gray-100';
    const ratio = count / maxCount;
    if (ratio >= 0.8) return 'bg-blue-600';
    if (ratio >= 0.6) return 'bg-blue-500';
    if (ratio >= 0.4) return 'bg-blue-400';
    if (ratio >= 0.2) return 'bg-blue-300';
    return 'bg-blue-200';
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        時間帯別の予定分布
      </h3>

      <div className="overflow-x-auto">
        <div className="flex gap-1 min-w-fit">
          {workHours.map((item) => (
            <div key={item.hour} className="flex flex-col items-center">
              <div
                className={`w-8 h-16 rounded ${getIntensity(item.eventCount)} transition-colors`}
                title={`${item.hour}時: ${item.eventCount}件`}
              />
              <span className="text-xs text-gray-500 mt-1">
                {item.hour}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500">
        <span>少ない</span>
        <div className="flex gap-1">
          <div className="w-4 h-4 bg-gray-100 rounded" />
          <div className="w-4 h-4 bg-blue-200 rounded" />
          <div className="w-4 h-4 bg-blue-300 rounded" />
          <div className="w-4 h-4 bg-blue-400 rounded" />
          <div className="w-4 h-4 bg-blue-500 rounded" />
          <div className="w-4 h-4 bg-blue-600 rounded" />
        </div>
        <span>多い</span>
      </div>
    </div>
  );
}
