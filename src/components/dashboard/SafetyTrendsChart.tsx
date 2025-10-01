import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { SafetyMetrics } from '../../types/dashboard';

interface SafetyTrendsChartProps {
  data: SafetyMetrics[];
  selectedKpiType?: string;
  chartType?: 'line' | 'bar';
}

const SafetyTrendsChart: React.FC<SafetyTrendsChartProps> = ({
  data,
  selectedKpiType = 'all',
  chartType = 'line'
}) => {

  const prepareChartData = () => {
    if (!data || data.length === 0) return [];

    // Sort data by month order
    const monthOrder = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const sortedData = [...data].sort((a, b) => {
      return monthOrder.indexOf(a.month) - monthOrder.indexOf(b.month);
    });

    return sortedData.map(item => {
      const baseData = {
        month: item.month,
        name: item.month.substring(0, 3), // Short month name for display
      };

      // Add KPI data based on selected type
      if (selectedKpiType === 'all' || selectedKpiType === 'incidents') {
        Object.assign(baseData, {
          'Fatality Target': item.fatality_target,
          'Fatality Actual': item.fatality_actual,
          'LTI Target': item.lti_target,
          'LTI Actual': item.lti_actual,
          'Property Damage Target': item.property_damage_target,
          'Property Damage Actual': item.property_damage_actual,
          'Penalty/Memo Target': item.penalty_memo_target,
          'Penalty/Memo Actual': item.penalty_memo_actual,
        });
      }

      if (selectedKpiType === 'all' || selectedKpiType === 'training') {
        Object.assign(baseData, {
          'EHS Training Target': item.ehs_training_target,
          'EHS Training Actual': item.ehs_training_actual,
          'HSE Induction Target': item.hse_induction_target,
          'HSE Induction Actual': item.hse_induction_actual,
        });
      }

      if (selectedKpiType === 'all' || selectedKpiType === 'compliance') {
        Object.assign(baseData, {
          'Inspection Target': item.inspection_target,
          'Inspection Actual': item.inspection_actual,
          'Mock Drill Target': item.mock_drill_target,
          'Mock Drill Actual': item.mock_drill_actual,
          'Walkthrough Target': item.walkthrough_target,
          'Walkthrough Actual': item.walkthrough_actual,
          'HSE Committee Target': item.hse_committee_meeting_target,
          'HSE Committee Actual': item.hse_committee_meeting_actual,
          'Work Permit Target': item.work_permit_target,
          'Work Permit Actual': item.work_permit_actual,
        });
      }

      return baseData;
    });
  };

  const getChartLines = () => {
    const colors = {
      target: '#8884d8',
      actual: '#82ca9d',
      incidents: '#ff7300',
      training: '#387908',
      compliance: '#8dd1e1'
    };

    const lines = [];

    if (selectedKpiType === 'incidents' || selectedKpiType === 'all') {
      lines.push(
        { key: 'Fatality Target', color: colors.target, strokeDasharray: '5 5' },
        { key: 'Fatality Actual', color: '#ff4444', strokeWidth: 2 },
        { key: 'LTI Target', color: colors.target, strokeDasharray: '5 5' },
        { key: 'LTI Actual', color: '#ff6666', strokeWidth: 2 },
      );
    }

    if (selectedKpiType === 'training' || selectedKpiType === 'all') {
      lines.push(
        { key: 'EHS Training Target', color: colors.target, strokeDasharray: '5 5' },
        { key: 'EHS Training Actual', color: colors.training, strokeWidth: 2 },
        { key: 'HSE Induction Target', color: colors.target, strokeDasharray: '5 5' },
        { key: 'HSE Induction Actual', color: '#4a7c3a', strokeWidth: 2 },
      );
    }

    if (selectedKpiType === 'compliance' || selectedKpiType === 'all') {
      lines.push(
        { key: 'Inspection Target', color: colors.target, strokeDasharray: '5 5' },
        { key: 'Inspection Actual', color: colors.compliance, strokeWidth: 2 },
        { key: 'Work Permit Target', color: colors.target, strokeDasharray: '5 5' },
        { key: 'Work Permit Actual', color: '#6bb8cc', strokeWidth: 2 },
      );
    }

    return lines;
  };

  const chartData = prepareChartData();
  const chartLines = getChartLines();

  if (chartData.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Safety Metrics Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-500">
            No trend data available
          </div>
        </CardContent>
      </Card>
    );
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      // Group payload by target/actual pairs
      const groupedData = payload.reduce((acc: any, entry: any) => {
        const isTarget = entry.dataKey.includes('Target');
        const baseName = entry.dataKey.replace(' Target', '').replace(' Actual', '');

        if (!acc[baseName]) {
          acc[baseName] = {};
        }

        acc[baseName][isTarget ? 'target' : 'actual'] = entry;
        return acc;
      }, {});

      return (
        <div className="rounded-xl border border-slate-200/60 bg-white/95 backdrop-blur-md p-3 shadow-lg ring-1 ring-black/5">
          <div className="space-y-2">
            <div className="text-sm font-semibold text-slate-800 border-b border-slate-100 pb-1">{label}</div>
            <div className="space-y-1">
              {Object.entries(groupedData).map(([baseName, data]: [string, any], index) => (
                <div key={index} className="space-y-0.5">
                  <div className="text-xs font-medium text-slate-700">{baseName}</div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {data.target && (
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Target:</span>
                        <span className="font-semibold text-slate-800">{data.target.value}</span>
                      </div>
                    )}
                    {data.actual && (
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Actual:</span>
                        <span className="font-semibold" style={{ color: data.actual.color }}>
                          {data.actual.value}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="w-full bg-white/80 backdrop-blur-sm border-0 shadow-sm hover:shadow-lg transition-all duration-300">
      <CardHeader className="pb-6">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-bold text-gray-900 mb-2">
              Safety Metrics Trends
            </CardTitle>
            <p className="text-sm text-gray-600">
              Monthly performance tracking across key safety indicators
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <div className={`px-3 py-1 rounded-full text-xs font-medium border ${
              selectedKpiType === 'all' ? 'bg-blue-50 text-blue-700 border-blue-200' :
              selectedKpiType === 'incidents' ? 'bg-red-50 text-red-700 border-red-200' :
              selectedKpiType === 'training' ? 'bg-green-50 text-green-700 border-green-200' :
              'bg-purple-50 text-purple-700 border-purple-200'
            }`}>
              {selectedKpiType === 'all' ? 'All KPIs' :
               selectedKpiType === 'incidents' ? 'Incident KPIs' :
               selectedKpiType === 'training' ? 'Training KPIs' : 'Compliance KPIs'}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-96 w-full bg-gray-50/30 rounded-xl p-4">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'line' ? (
              <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid
                  strokeDasharray="2 2"
                  stroke="#e5e7eb"
                  opacity={0.5}
                  horizontal={true}
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 12, fill: '#6b7280', fontWeight: 500 }}
                  tickLine={false}
                  axisLine={false}
                  dy={10}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: '#6b7280', fontWeight: 500 }}
                  tickLine={false}
                  axisLine={false}
                  dx={-10}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{
                    fontSize: '12px',
                    paddingTop: '20px'
                  }}
                  iconType="line"
                />
                {chartLines.map((line) => (
                  <Line
                    key={line.key}
                    type="monotone"
                    dataKey={line.key}
                    stroke={line.color}
                    strokeWidth={line.strokeWidth || 2}
                    strokeDasharray={line.strokeDasharray}
                    dot={{ r: 4, strokeWidth: 2, fill: '#ffffff' }}
                    activeDot={{ r: 6, strokeWidth: 2, fill: line.color }}
                  />
                ))}
              </LineChart>
            ) : (
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid
                  strokeDasharray="2 2"
                  stroke="#e5e7eb"
                  opacity={0.5}
                  horizontal={true}
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 12, fill: '#6b7280', fontWeight: 500 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: '#6b7280', fontWeight: 500 }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: '12px' }}
                />
                {chartLines.map((bar, index) => (
                  <Bar
                    key={bar.key}
                    dataKey={bar.key}
                    fill={bar.color}
                    opacity={bar.key.includes('Target') ? 0.6 : 1}
                    radius={[2, 2, 0, 0]}
                  />
                ))}
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Modern Legend */}
        <div className="mt-6 pt-4 border-t border-gray-100">
          <div className="flex flex-wrap gap-6 justify-center">
            <div className="flex items-center gap-2 px-3 py-1 bg-gray-50 rounded-lg">
              <div className="w-3 h-0.5 bg-gray-400" style={{ borderTop: '2px dashed #8884d8' }}></div>
              <span className="text-xs font-medium text-gray-700">Target Values</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-gray-50 rounded-lg">
              <div className="w-3 h-0.5 bg-green-500"></div>
              <span className="text-xs font-medium text-gray-700">Actual Values</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SafetyTrendsChart;