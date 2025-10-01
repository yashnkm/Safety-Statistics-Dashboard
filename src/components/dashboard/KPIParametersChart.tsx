import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { ChartContainer, ChartTooltipContent, ChartLegendContent, type ChartConfig } from '../ui/chart';
import { SafetyMetrics } from '../../types/dashboard';

interface KPIParametersChartProps {
  data: SafetyMetrics[];
  selectedMonth: string | string[];
}

const KPIParametersChart: React.FC<KPIParametersChartProps> = ({
  data,
  selectedMonth
}) => {

  const prepareChartData = () => {
    let filteredData: SafetyMetrics[];

    if (Array.isArray(selectedMonth)) {
      // Multi-month selection: filter data for selected months
      filteredData = data.filter(item => selectedMonth.includes(item.month));
    } else {
      // Single month selection
      const monthData = data.find(item => item.month === selectedMonth);
      filteredData = monthData ? [monthData] : [];
    }

    if (filteredData.length === 0) return [];

    // Calculate averages for multi-month or use single month data
    const calculateKPIData = (kpiKey: keyof SafetyMetrics, targetKey: keyof SafetyMetrics, isIncident: boolean) => {
      const totalActual = filteredData.reduce((sum, item) => sum + (item[kpiKey] as number), 0);
      const totalTarget = filteredData.reduce((sum, item) => sum + (item[targetKey] as number), 0);
      const avgActual = totalActual / filteredData.length;
      const avgTarget = totalTarget / filteredData.length;

      let achievement = 0;
      if (avgTarget > 0) {
        achievement = isIncident
          ? Math.max(0, Math.round(100 - ((avgActual / avgTarget) * 100)))
          : Math.min(100, Math.round((avgActual / avgTarget) * 100));
      } else if (isIncident && avgActual === 0) {
        achievement = 100;
      }

      return { target: avgTarget, actual: avgActual, achievement };
    };

    const fatalityData = calculateKPIData('fatality_actual', 'fatality_target', true);
    const ltiData = calculateKPIData('lti_actual', 'lti_target', true);
    const propertyData = calculateKPIData('property_damage_actual', 'property_damage_target', true);
    const penaltyData = calculateKPIData('penalty_memo_actual', 'penalty_memo_target', true);
    const ehsTrainingData = calculateKPIData('ehs_training_actual', 'ehs_training_target', false);
    const inspectionData = calculateKPIData('inspection_actual', 'inspection_target', false);
    const mockDrillData = calculateKPIData('mock_drill_actual', 'mock_drill_target', false);
    const walkthroughData = calculateKPIData('walkthrough_actual', 'walkthrough_target', false);
    const committeeData = calculateKPIData('hse_committee_meeting_actual', 'hse_committee_meeting_target', false);
    const inductionData = calculateKPIData('hse_induction_actual', 'hse_induction_target', false);
    const workPermitData = calculateKPIData('work_permit_actual', 'work_permit_target', false);

    const kpiData = [
      {
        name: 'Fatality',
        shortName: 'Fatal',
        target: fatalityData.target,
        actual: fatalityData.actual,
        achievement: fatalityData.achievement,
        isIncident: true
      },
      {
        name: 'LTI',
        shortName: 'LTI',
        target: ltiData.target,
        actual: ltiData.actual,
        achievement: ltiData.achievement,
        isIncident: true
      },
      {
        name: 'Property Damage',
        shortName: 'Property',
        target: propertyData.target,
        actual: propertyData.actual,
        achievement: propertyData.achievement,
        isIncident: true
      },
      {
        name: 'Penalty',
        shortName: 'Penalty',
        target: penaltyData.target,
        actual: penaltyData.actual,
        achievement: penaltyData.achievement,
        isIncident: true
      },
      {
        name: 'EHS Training',
        shortName: 'Training',
        target: ehsTrainingData.target,
        actual: ehsTrainingData.actual,
        achievement: ehsTrainingData.achievement,
        isIncident: false
      },
      {
        name: 'Inspection',
        shortName: 'Inspect',
        target: inspectionData.target,
        actual: inspectionData.actual,
        achievement: inspectionData.achievement,
        isIncident: false
      },
      {
        name: 'Mock Drill',
        shortName: 'Drill',
        target: mockDrillData.target,
        actual: mockDrillData.actual,
        achievement: mockDrillData.achievement,
        isIncident: false
      },
      {
        name: 'Walkthrough',
        shortName: 'Walk',
        target: walkthroughData.target,
        actual: walkthroughData.actual,
        achievement: walkthroughData.achievement,
        isIncident: false
      },
      {
        name: 'HSE Committee Meeting',
        shortName: 'Committee',
        target: committeeData.target,
        actual: committeeData.actual,
        achievement: committeeData.achievement,
        isIncident: false
      },
      {
        name: 'HSE Induction',
        shortName: 'Induction',
        target: inductionData.target,
        actual: inductionData.actual,
        achievement: inductionData.achievement,
        isIncident: false
      },
      {
        name: 'Work Permit',
        shortName: 'Permit',
        target: workPermitData.target,
        actual: workPermitData.actual,
        achievement: workPermitData.achievement,
        isIncident: false
      }
    ];

    return kpiData;
  };

  const chartData = prepareChartData();

  if (chartData.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900">KPI Parameters - {selectedMonth}</h3>
        </div>
        <div className="text-center py-8 text-gray-500">
          No data available for {selectedMonth}
        </div>
      </div>
    );
  }

  const chartConfig = {
    target: {
      label: "Target",
      color: "hsl(var(--muted-foreground))",
    },
    actual: {
      label: "Actual",
      color: "hsl(var(--primary))",
    },
  } satisfies ChartConfig;

  const getBarColor = (item: any) => {
    if (item.isIncident) {
      return item.actual <= item.target ? 'hsl(var(--success))' : 'hsl(var(--danger))';
    } else {
      if (item.achievement >= 100) return 'hsl(var(--success))';
      if (item.achievement >= 80) return 'hsl(var(--warning))';
      return 'hsl(var(--danger))';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">KPI Parameters</h3>
        <div className="text-sm text-gray-500">
          <span className="font-medium text-gray-900">{selectedMonth}</span> Performance
        </div>
      </div>

      <ChartContainer config={chartConfig} className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
            barCategoryGap="15%"
          >
          <CartesianGrid
            strokeDasharray="2 2"
            stroke="#e5e7eb"
            opacity={0.6}
            vertical={false}
          />
          <XAxis
            dataKey="shortName"
            tick={{
              fontSize: 12,
              fill: '#374151',
              fontWeight: 500
            }}
            tickLine={{ stroke: '#d1d5db', strokeWidth: 1 }}
            axisLine={{ stroke: '#374151', strokeWidth: 1 }}
            height={60}
            interval={0}
          />
          <YAxis
            domain={[0, 120]}
            tick={{
              fontSize: 12,
              fill: '#374151',
              fontWeight: 500
            }}
            tickLine={{ stroke: '#d1d5db', strokeWidth: 1 }}
            axisLine={{ stroke: '#374151', strokeWidth: 1 }}
            label={{
              value: 'Count',
              angle: -90,
              position: 'insideLeft',
              style: {
                textAnchor: 'middle',
                fill: '#374151',
                fontSize: 14,
                fontWeight: 500
              }
            }}
          />
          <Tooltip
            content={({ active, payload, label }) => {
              if (!active || !payload || !payload.length) return null;
              const data = payload[0].payload;
              return (
                <div className="rounded-lg border bg-background p-3 shadow-md">
                  <div className="grid gap-2">
                    <div className="text-sm font-medium text-foreground">{data.name}</div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full" style={{ backgroundColor: 'hsl(var(--muted-foreground))' }} />
                      <span className="text-sm text-muted-foreground">Target:</span>
                      <span className="text-sm font-medium text-foreground">{data.target}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full" style={{ backgroundColor: getBarColor(data) }} />
                      <span className="text-sm text-muted-foreground">Actual:</span>
                      <span className="text-sm font-medium text-foreground">{data.actual}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Achievement:</span>
                      <span
                        className="text-sm font-medium"
                        style={{ color: getBarColor(data) }}
                      >
                        {data.achievement}%
                      </span>
                    </div>
                    {((data.actual < data.target && !data.isIncident) || (data.actual > data.target && data.isIncident)) && (
                      <div className="text-xs" style={{ color: 'hsl(var(--danger))' }}>
                        ⚠️ {data.isIncident ? 'Above Target (Incident)' : 'Below Target'}
                      </div>
                    )}
                  </div>
                </div>
              );
            }}
          />
          <Legend
            content={({ payload }) => (
              <div className="flex items-center justify-center gap-6 mt-6">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-3 bg-gray-700 rounded-sm"></div>
                  <span className="text-sm font-medium text-gray-700">Actual</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-3 bg-amber-500 rounded-sm"></div>
                  <span className="text-sm font-medium text-gray-700">Target</span>
                </div>
              </div>
            )}
          />

          <Bar
            dataKey="target"
            fill="#f59e0b"
            name="Target"
            radius={[2, 2, 0, 0]}
            maxBarSize={40}
          />
          <Bar
            dataKey="actual"
            fill="#374151"
            name="Actual"
            radius={[2, 2, 0, 0]}
            maxBarSize={40}
          />
        </BarChart>
        </ResponsiveContainer>
      </ChartContainer>

      {/* Achievement Summary Grid */}
      <div className="mt-6 grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {chartData.map((item) => {
          const statusColor = item.isIncident
            ? (item.actual <= item.target ? 'hsl(var(--success))' : 'hsl(var(--danger))')
            : (item.achievement >= 100 ? 'hsl(var(--success))' :
               item.achievement >= 80 ? 'hsl(var(--warning))' : 'hsl(var(--danger))');

          return (
            <div
              key={item.name}
              className="p-3 rounded-lg text-center transition-all duration-200 hover:scale-105"
              style={{
                backgroundColor: statusColor + '0d',
                border: `1px solid ${statusColor}33`
              }}
            >
              <div className="text-xs font-semibold text-gray-800 mb-1">
                {item.shortName}
              </div>
              <div
                className="text-sm font-bold"
                style={{ color: statusColor }}
              >
                {item.achievement}%
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {item.actual}/{item.target}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default KPIParametersChart;