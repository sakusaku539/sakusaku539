import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { DayOfWeekBreakdown } from '../types/analysis';
import { formatDuration } from '../utils/analyzer';

interface DayOfWeekChartProps {
  data: DayOfWeekBreakdown[];
}

export function DayOfWeekChart({ data }: DayOfWeekChartProps) {
  // 月曜始まりに並び替え
  const orderedData = [
    data[1], // 月
    data[2], // 火
    data[3], // 水
    data[4], // 木
    data[5], // 金
    data[6], // 土
    data[0], // 日
  ];

  const chartData = orderedData.map((item) => ({
    name: item.dayLabel,
    minutes: Math.round(item.averageMinutes),
    isWeekend: item.dayOfWeek === 0 || item.dayOfWeek === 6,
  }));

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        曜日別の平均稼働時間
      </h3>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis
              tickFormatter={(value) => `${Math.round(value / 60)}h`}
            />
            <Tooltip
              formatter={(value) => formatDuration(Number(value))}
              labelFormatter={(label) => `${label}曜日`}
            />
            <Bar
              dataKey="minutes"
              fill="#3B82F6"
              radius={[4, 4, 0, 0]}
              name="稼働時間"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex items-center justify-center gap-4 text-sm text-gray-500">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-blue-500 rounded" />
          <span>平日</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-blue-300 rounded" />
          <span>週末</span>
        </div>
      </div>
    </div>
  );
}
