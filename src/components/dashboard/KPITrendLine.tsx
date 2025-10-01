import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Legend } from 'recharts';
import { ChartContainer, type ChartConfig } from '../ui/chart';
import { SafetyMetrics } from '../../types/dashboard';

interface KPITrendLineProps {
  data: SafetyMetrics[];
  selectedMonth: string | string[];
}

const KPITrendLine: React.FC<KPITrendLineProps> = ({
  data,
  selectedMonth
}) => {

  const calculateMonthlyKPIScore = (monthData: SafetyMetrics): number => {
    const kpis = [
      { target: monthData.fatality_target, actual: monthData.fatality_actual, isIncident: true },
      { target: monthData.lti_target, actual: monthData.lti_actual, isIncident: true },
      { target: monthData.property_damage_target, actual: monthData.property_damage_actual, isIncident: true },
      { target: monthData.penalty_memo_target, actual: monthData.penalty_memo_actual, isIncident: true },
      { target: monthData.ehs_training_target, actual: monthData.ehs_training_actual, isIncident: false },
      { target: monthData.inspection_target, actual: monthData.inspection_actual, isIncident: false },
      { target: monthData.mock_drill_target, actual: monthData.mock_drill_actual, isIncident: false },
      { target: monthData.walkthrough_target, actual: monthData.walkthrough_actual, isIncident: false },
      { target: monthData.hse_committee_meeting_target, actual: monthData.hse_committee_meeting_actual, isIncident: false },
      { target: monthData.hse_induction_target, actual: monthData.hse_induction_actual, isIncident: false },
      { target: monthData.work_permit_target, actual: monthData.work_permit_actual, isIncident: false }
    ];

    let totalScore = 0;
    let validKpis = 0;

    kpis.forEach(kpi => {
      if (kpi.target > 0) {
        let achievement;
        if (kpi.isIncident) {
          // For incidents, lower actual is better
          // Score = 100 - (actual/target * 100), but minimum 0
          achievement = Math.max(0, 100 - ((kpi.actual / kpi.target) * 100));
        } else {
          // For other KPIs, higher actual is better
          achievement = Math.min(100, (kpi.actual / kpi.target) * 100);
        }
        totalScore += achievement;
        validKpis++;
      } else if (kpi.isIncident && kpi.actual === 0) {
        // Zero incidents when target is 0 = perfect score
        totalScore += 100;
        validKpis++;
      }
    });

    return validKpis > 0 ? totalScore / validKpis : 0;
  };

  const prepareChartData = () => {
    const monthOrder = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];

    // Sort months in chronological order
    const sortedData = [...data].sort((a, b) => {
      return monthOrder.indexOf(a.month) - monthOrder.indexOf(b.month);
    });

    return sortedData.map(monthData => {
      const score = calculateMonthlyKPIScore(monthData);
      const isSelected = Array.isArray(selectedMonth)
        ? selectedMonth.includes(monthData.month)
        : monthData.month === selectedMonth;

      return {
        month: monthData.month,
        shortMonth: monthData.month.substring(0, 3),
        score: Math.round(score * 10) / 10, // Round to 1 decimal
        isSelected,
        // Add individual KPI data for tooltip
        fatality: monthData.fatality_actual,
        lti: monthData.lti_actual,
        ehs_training: monthData.ehs_training_actual,
        inspection: monthData.inspection_actual,
        work_permit: monthData.work_permit_actual
      };
    });
  };

  const chartData = prepareChartData();

  const chartConfig = {
    score: {
      label: "KPI Score",
      color: "hsl(var(--chart-1))",
    },
  } satisfies ChartConfig;

  if (chartData.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        No trend data available
      </div>
    );
  }

  const selectedMonthScore = Array.isArray(selectedMonth)
    ? chartData.filter(item => item.isSelected).reduce((sum, item, _, arr) => sum + item.score / arr.length, 0)
    : chartData.find(item => item.isSelected)?.score || 0;
  const averageScore = chartData.reduce((sum, item) => sum + item.score, 0) / chartData.length;

  const CustomDot = (props: any) => {
    const { cx, cy, payload } = props;
    if (!payload) return null;

    const isSelected = payload.isSelected;
    const score = payload.score;

    const dotColor = score >= 71
      ? '#22c55e'
      : score >= 31
      ? '#eab308'
      : '#ef4444';

    return (
      <circle
        cx={cx}
        cy={cy}
        r={isSelected ? 8 : 5}
        fill={isSelected ? '#3b82f6' : dotColor}
        stroke={isSelected ? 'white' : '#ffffff'}
        strokeWidth={isSelected ? 3 : 2}
        style={isSelected ? { filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' } : {}}
      />
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-1">KPI Score (Month-wise Trend)</h3>
          <p className="text-sm text-gray-500">Monthly safety performance progression</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500 mb-1">Current Period</div>
          <div className="text-lg font-bold" style={{ color: 'hsl(var(--chart-1))' }}>
            {selectedMonth}: {selectedMonthScore.toFixed(1)}%
          </div>
          <div className="text-xs text-gray-500">
            Average: {averageScore.toFixed(1)}%
          </div>
        </div>
      </div>

      <ChartContainer config={chartConfig} className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="hsl(var(--border))"
            opacity={0.3}
          />
          <XAxis
            dataKey="shortMonth"
            tick={{
              fontSize: 11,
              fill: 'hsl(var(--muted-foreground))'
            }}
            tickLine={{ stroke: 'hsl(var(--border))' }}
            axisLine={{ stroke: 'hsl(var(--border))' }}
          />
          <YAxis
            domain={[0, 100]}
            tick={{
              fontSize: 11,
              fill: 'hsl(var(--muted-foreground))'
            }}
            tickLine={{ stroke: 'hsl(var(--border))' }}
            axisLine={{ stroke: 'hsl(var(--border))' }}
            label={{
              value: 'Score (%)',
              angle: -90,
              position: 'insideLeft',
              style: { textAnchor: 'middle', fill: 'hsl(var(--muted-foreground))' }
            }}
          />
          <Tooltip
            content={({ active, payload, label }) => {
              if (!active || !payload || !payload.length) return null;
              const data = payload[0].payload;
              return (
                <div className="rounded-lg border bg-background p-3 shadow-md">
                  <div className="grid gap-2">
                    <div className="text-sm font-medium text-foreground">{data.month}</div>
                    <div className="flex items-center gap-2">
                      <div
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: 'hsl(var(--chart-1))' }}
                      />
                      <span className="text-sm text-muted-foreground">KPI Score:</span>
                      <span className="text-sm font-medium text-foreground">{data.score}%</span>
                    </div>
                    <div className="border-t pt-2 mt-1">
                      <div className="text-xs text-muted-foreground mb-1">Key Metrics:</div>
                      <div className="grid grid-cols-2 gap-1 text-xs">
                        <div>Training: {data.ehs_training}</div>
                        <div>Inspection: {data.inspection}</div>
                        <div>Permits: {data.work_permit}</div>
                        {(data.fatality > 0 || data.lti > 0) && (
                          <div style={{ color: 'hsl(var(--danger))' }}>
                            Incidents: {data.fatality + data.lti}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }}
          />

          {/* Performance threshold lines */}
          <ReferenceLine
            y={71}
            stroke="#22c55e"
            strokeDasharray="5 5"
            opacity={0.7}
          />
          <ReferenceLine
            y={31}
            stroke="#eab308"
            strokeDasharray="5 5"
            opacity={0.7}
          />

          <Legend
            content={({ payload }) => (
              <div className="flex items-center justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-0.5 bg-blue-500"></div>
                  <span className="text-sm text-gray-600">KPI Score</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-0.5 bg-green-500 opacity-70" style={{ borderTop: '2px dashed #22c55e' }}></div>
                  <span className="text-sm text-gray-600">Target (71%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-0.5 bg-yellow-500 opacity-70" style={{ borderTop: '2px dashed #eab308' }}></div>
                  <span className="text-sm text-gray-600">Threshold (31%)</span>
                </div>
              </div>
            )}
          />

          <Line
            type="monotone"
            dataKey="score"
            stroke="#3b82f6"
            strokeWidth={3}
            dot={<CustomDot />}
            activeDot={{
              r: 6,
              stroke: '#1d4ed8',
              strokeWidth: 2,
              fill: 'white'
            }}
            connectNulls={false}
          />
        </LineChart>
        </ResponsiveContainer>
      </ChartContainer>

      {/* Performance zones legend */}
      <div className="flex items-center justify-center space-x-4 mt-4 text-xs">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-0.5 rounded" style={{ backgroundColor: 'hsl(var(--danger))' }}></div>
          <span className="text-gray-600">0-30: Critical</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-0.5 rounded" style={{ backgroundColor: 'hsl(var(--warning))' }}></div>
          <span className="text-gray-600">31-70: Medium</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-0.5 rounded" style={{ backgroundColor: 'hsl(var(--success))' }}></div>
          <span className="text-gray-600">71-100: Excellent</span>
        </div>
      </div>
    </div>
  );
};

export default KPITrendLine;