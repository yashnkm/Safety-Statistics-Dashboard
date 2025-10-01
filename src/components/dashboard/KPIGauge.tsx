import React from 'react';
import HalfCircleGauge from './HalfCircleGauge';

interface KPIGaugeProps {
  targetScore: number;
  achievedScore: number;
  selectedMonth: string | string[];
}

const KPIGauge: React.FC<KPIGaugeProps> = ({
  targetScore = 100,
  achievedScore = 0,
  selectedMonth
}) => {
  const getDisplayText = () => {
    if (Array.isArray(selectedMonth)) {
      if (selectedMonth.length === 1) {
        return `${selectedMonth[0]} Performance`;
      } else if (selectedMonth.length > 1) {
        return `Multi-Month Average (${selectedMonth.length} months)`;
      }
      return 'Performance Overview';
    } else {
      return `${selectedMonth} Performance`;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
      {/* Simple Header */}
      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-1">
          KPI Achievement Score
        </h2>
        <p className="text-sm text-gray-500">{getDisplayText()}</p>
      </div>

      {/* Clean Gauge */}
      <div className="relative">
        <HalfCircleGauge
          actual={achievedScore}
          target={targetScore}
          size={280}
          strokeWidth={20}
          showNeedle={true}
          animated={true}
        />

        {/* Floating Stats Cards */}
        <div className="absolute -bottom-24 left-4 right-4 grid grid-cols-2 gap-3">
          <div className="bg-white/80 backdrop-blur-sm rounded-lg border border-white/20 p-3 shadow-lg">
            <div className="text-xs text-slate-500 font-medium">Benchmark</div>
            <div className="text-lg font-bold text-slate-800">{targetScore}</div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-lg border border-white/20 p-3 shadow-lg">
            <div className="text-xs text-slate-500 font-medium">Achieved</div>
            <div className="text-lg font-bold" style={{ color: 'hsl(142 76% 36%)' }}>
              {achievedScore.toFixed(1)}
            </div>
          </div>
        </div>
      </div>

      {/* Performance Insights */}
      <div className="mt-24 pt-6 border-t border-gray-100">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="space-y-1">
            <div className="text-xs text-slate-500 font-medium">Gap</div>
            <div className="text-sm font-bold text-slate-700">
              {(targetScore - achievedScore).toFixed(1)}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-slate-500 font-medium">Progress</div>
            <div className="text-sm font-bold text-blue-600">
              {((achievedScore / targetScore) * 100).toFixed(0)}%
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-slate-500 font-medium">Trend</div>
            <div className="text-sm font-bold flex items-center justify-center gap-1" style={{ color: 'hsl(142 76% 36%)' }}>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              +2.3%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KPIGauge;