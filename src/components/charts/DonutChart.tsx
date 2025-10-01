import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface DonutChartProps {
  data: Array<{ name: string; value: number; color: string }>;
  innerRadius?: number;
  outerRadius?: number;
  centerText?: string;
  centerSubtext?: string;
}

const DonutChart: React.FC<DonutChartProps> = ({
  data,
  innerRadius = 60,
  outerRadius = 100,
  centerText,
  centerSubtext
}) => {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="rounded-xl border border-slate-200/60 bg-white/95 backdrop-blur-md p-3 shadow-lg ring-1 ring-black/5">
          <div className="space-y-1">
            <div className="text-sm font-semibold text-slate-800">{data.name}</div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-800">{data.value}</span>
              {data.payload.percentage && (
                <span className="text-xs text-slate-500">({data.payload.percentage}%)</span>
              )}
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="relative w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {centerText && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{centerText}</div>
            {centerSubtext && (
              <div className="text-sm text-gray-600">{centerSubtext}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DonutChart;