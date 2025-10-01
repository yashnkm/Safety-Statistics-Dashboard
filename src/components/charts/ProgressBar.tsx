import React from 'react';

interface ProgressBarProps {
  label: string;
  current: number;
  target: number;
  color?: string;
  height?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  label,
  current,
  target,
  color = '#10b981',
  height = 'h-4'
}) => {
  const percentage = Math.min((current / target) * 100, 100);
  const isOverTarget = current > target;

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <div className="text-sm text-gray-600">
          <span className={`font-semibold ${isOverTarget ? 'text-green-600' : 'text-gray-900'}`}>
            {current}
          </span>
          <span className="mx-1">/</span>
          <span>{target}</span>
        </div>
      </div>

      <div className={`w-full bg-gray-200 rounded-full ${height}`}>
        <div
          className={`${height} rounded-full transition-all duration-500 ease-out relative ${
            isOverTarget ? 'bg-green-600' : ''
          }`}
          style={{
            width: `${percentage}%`,
            backgroundColor: isOverTarget ? '#059669' : color,
          }}
        >
          {percentage > 15 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-medium text-white">
                {percentage.toFixed(0)}%
              </span>
            </div>
          )}
        </div>
      </div>

      {percentage < 15 && (
        <div className="text-right">
          <span className={`text-xs font-medium ${
            isOverTarget ? 'text-green-600' : 'text-gray-600'
          }`}>
            {percentage.toFixed(0)}%
          </span>
        </div>
      )}
    </div>
  );
};

export default ProgressBar;