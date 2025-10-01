import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface GaugeChartProps {
  value: number;
  max: number;
  title: string;
  color?: string;
  size?: number;
}

const GaugeChart: React.FC<GaugeChartProps> = ({
  value,
  max,
  title,
  color = '#10b981',
  size = 160
}) => {
  const percentage = Math.min((value / max) * 100, 100);
  const angle = (percentage / 100) * 180; // Half circle

  // Create data for the gauge
  const data = [
    { name: 'completed', value: percentage, color: color },
    { name: 'remaining', value: 100 - percentage, color: '#e5e7eb' }
  ];

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size / 2 + 20 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="90%"
              startAngle={180}
              endAngle={0}
              innerRadius={size * 0.3}
              outerRadius={size * 0.45}
              paddingAngle={0}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Needle */}
        <div
          className="absolute bottom-0 left-1/2 origin-bottom w-0.5 bg-gray-800 rounded-t-full"
          style={{
            height: size * 0.35,
            transform: `translateX(-50%) rotate(${angle - 90}deg)`,
            transformOrigin: 'bottom center'
          }}
        />

        {/* Center circle */}
        <div
          className="absolute bottom-0 left-1/2 bg-gray-800 rounded-full transform -translate-x-1/2"
          style={{
            width: 8,
            height: 8,
            bottom: -4
          }}
        />

        {/* Value display */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center">
          <div className="text-2xl font-bold text-gray-900">{value}</div>
          <div className="text-xs text-gray-600">{percentage.toFixed(0)}%</div>
        </div>
      </div>

      <div className="mt-2 text-center">
        <div className="text-sm font-medium text-gray-700">{title}</div>
        <div className="text-xs text-gray-500">Max: {max}</div>
      </div>
    </div>
  );
};

export default GaugeChart;