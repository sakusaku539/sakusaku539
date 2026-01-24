import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import type { CategoryBreakdown as CategoryBreakdownType } from '../types/analysis';
import { CATEGORY_LABELS, CATEGORY_COLORS, type EventCategory } from '../types/event';
import { formatDuration } from '../utils/analyzer';

interface CategoryBreakdownProps {
  data: CategoryBreakdownType[];
}

export function CategoryBreakdown({ data }: CategoryBreakdownProps) {
  const chartData = data
    .filter((item) => item.totalMinutes > 0)
    .map((item) => ({
      name: CATEGORY_LABELS[item.category],
      value: item.totalMinutes,
      percentage: item.percentage,
      color: CATEGORY_COLORS[item.category],
    }));

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        業務カテゴリ別の時間配分
      </h3>

      <div className="grid md:grid-cols-2 gap-6">
        {/* 円グラフ */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => formatDuration(Number(value))}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* テーブル */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 text-gray-600 font-medium">カテゴリ</th>
                <th className="text-right py-2 text-gray-600 font-medium">時間</th>
                <th className="text-right py-2 text-gray-600 font-medium">割合</th>
                <th className="text-right py-2 text-gray-600 font-medium">件数</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <tr key={item.category} className="border-b border-gray-100">
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: CATEGORY_COLORS[item.category as EventCategory] }}
                      />
                      {CATEGORY_LABELS[item.category as EventCategory]}
                    </div>
                  </td>
                  <td className="text-right py-3 text-gray-700">
                    {formatDuration(item.totalMinutes)}
                  </td>
                  <td className="text-right py-3 text-gray-700">
                    {item.percentage.toFixed(1)}%
                  </td>
                  <td className="text-right py-3 text-gray-500">
                    {item.eventCount}件
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
