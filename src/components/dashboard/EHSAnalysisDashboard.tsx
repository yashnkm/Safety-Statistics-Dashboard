import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import MonthSidebar from './MonthSidebar';
import KPIGauge from './KPIGauge';
import KPIParametersChart from './KPIParametersChart';
import KPITrendLine from './KPITrendLine';
import { SafetyMetrics, DashboardFilters } from '../../types/dashboard';

interface EHSAnalysisDashboardProps {
  data: SafetyMetrics[];
  isLoading?: boolean;
  filters?: DashboardFilters;
  onFiltersChange?: (filters: DashboardFilters) => void;
}

const EHSAnalysisDashboard: React.FC<EHSAnalysisDashboardProps> = ({
  data,
  isLoading = false,
  filters,
  onFiltersChange
}) => {
  // Use filters from props if available, otherwise fallback to local state
  const selectedMonth = filters?.month || 'October';

  const handleMonthSelect = (month: string | string[]) => {
    if (onFiltersChange && filters) {
      onFiltersChange({
        ...filters,
        month: month
      });
    }
  };

  // Calculate KPI scores for all months
  const monthlyScores = useMemo(() => {
    const scores: { [key: string]: number } = {};

    data.forEach(monthData => {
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
            achievement = Math.max(0, 100 - ((kpi.actual / kpi.target) * 100));
          } else {
            // For other KPIs, higher actual is better
            achievement = Math.min(100, (kpi.actual / kpi.target) * 100);
          }
          totalScore += achievement;
          validKpis++;
        } else if (kpi.isIncident && kpi.actual === 0) {
          totalScore += 100;
          validKpis++;
        }
      });

      scores[monthData.month] = validKpis > 0 ? totalScore / validKpis : 0;
    });

    return scores;
  }, [data]);

  // Calculate score for selected month(s)
  const selectedMonthScore = useMemo(() => {
    if (Array.isArray(selectedMonth)) {
      // For multi-month selection, calculate average score
      const scores = selectedMonth.map(month => monthlyScores[month] || 0);
      return scores.length > 0 ? scores.reduce((sum, score) => sum + score, 0) / scores.length : 0;
    } else {
      return monthlyScores[selectedMonth] || 0;
    }
  }, [selectedMonth, monthlyScores]);

  // Get display text for selected period
  const selectedPeriodText = useMemo(() => {
    if (Array.isArray(selectedMonth)) {
      if (selectedMonth.length === 1) {
        return `${selectedMonth[0]} 2024`;
      } else if (selectedMonth.length > 1) {
        return `${selectedMonth.length} Months (${selectedMonth[0]} - ${selectedMonth[selectedMonth.length - 1]}) 2024`;
      }
      return '2024';
    } else {
      return `${selectedMonth} 2024`;
    }
  }, [selectedMonth]);

  if (isLoading) {
    return (
      <div className="flex h-screen bg-gray-50">
        {/* Sidebar skeleton */}
        <div className="w-64 p-4">
          <Card className="h-full animate-pulse">
            <CardContent className="space-y-4 pt-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="h-12 bg-gray-200 rounded"></div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Main content skeleton */}
        <div className="flex-1 p-6 space-y-6">
          <div className="grid grid-cols-2 gap-6 h-96">
            <Card className="animate-pulse">
              <CardContent className="h-full bg-gray-100"></CardContent>
            </Card>
            <Card className="animate-pulse">
              <CardContent className="h-full bg-gray-100"></CardContent>
            </Card>
          </div>
          <Card className="h-96 animate-pulse">
            <CardContent className="h-full bg-gray-100"></CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="flex h-screen bg-gray-50">
        <div className="w-64 p-4">
          <MonthSidebar
            selectedMonth={selectedMonth}
            onMonthSelect={handleMonthSelect}
            monthlyScores={{}}
          />
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">📊</div>
            <h2 className="text-2xl font-bold text-gray-700 mb-2">No Data Available</h2>
            <p className="text-gray-500 mb-6">Import your Excel file to see the EHS Analysis Dashboard</p>
            <div className="text-sm text-gray-400">
              Expected data: Monthly Target vs Actual values for all safety KPIs
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="flex">
        {/* Left Sidebar - Month Filter */}
        <div className="w-fit p-8 bg-white/80 backdrop-blur-sm border-r border-gray-100">
          <MonthSidebar
            selectedMonth={selectedMonth}
            onMonthSelect={handleMonthSelect}
            monthlyScores={monthlyScores}
          />
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-auto">
          <div className="p-8 max-w-7xl mx-auto">
            {/* Header Section */}
            <div className="mb-10">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-3 tracking-tight">
                    EHS KPI Analysis
                  </h1>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Environment, Health & Safety Key Performance Indicators
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-1">
                    Reporting Period
                  </div>
                  <div className="text-2xl font-bold text-gray-900">
                    {selectedPeriodText}
                  </div>
                </div>
              </div>

              {/* Performance Indicator Bar */}
              <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full transition-all duration-1000 ease-out rounded-full"
                  style={{
                    width: `${Math.min(selectedMonthScore, 100)}%`,
                    background: selectedMonthScore >= 71
                      ? 'linear-gradient(90deg, hsl(var(--success)), hsl(var(--performance-good)))'
                      : selectedMonthScore >= 31
                      ? 'linear-gradient(90deg, hsl(var(--warning)), hsl(var(--performance-warning)))'
                      : 'linear-gradient(90deg, hsl(var(--danger)), hsl(var(--performance-critical)))'
                  }}
                />
              </div>
            </div>

            {/* Main Dashboard Grid */}
            <div className="grid grid-cols-12 gap-8">
              {/* Gauge Chart - Primary Focus */}
              <div className="col-span-12 lg:col-span-7 animate-fade-in">
                <KPIGauge
                  targetScore={100}
                  achievedScore={selectedMonthScore}
                  selectedMonth={selectedMonth}
                />
              </div>

              {/* Quick Stats Cards */}
              <div className="col-span-12 lg:col-span-5 space-y-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                {/* Target Score Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-professional transition-all duration-300 group">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-gray-800 transition-colors">Target Score</h3>
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                      <span className="text-gray-600 text-sm font-bold">🎯</span>
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-700 mb-2 group-hover:scale-105 transition-transform">100.0</div>
                  <div className="text-sm text-gray-500">Benchmark Standard</div>
                  <div className="mt-4 w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div className="bg-gray-400 h-2 rounded-full w-full transition-all duration-500 group-hover:bg-gray-500" />
                  </div>
                </div>

                {/* Achievement Score Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-professional transition-all duration-300 group">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-gray-800 transition-colors">Achievement</h3>
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: selectedMonthScore >= 71
                          ? 'hsl(var(--success) / 0.1)'
                          : selectedMonthScore >= 31
                          ? 'hsl(var(--warning) / 0.1)'
                          : 'hsl(var(--danger) / 0.1)'
                      }}
                    >
                      <span className="text-sm font-bold transition-transform duration-300 group-hover:scale-110">
                        {selectedMonthScore >= 71 ? '✅' : selectedMonthScore >= 31 ? '⚠️' : '🔴'}
                      </span>
                    </div>
                  </div>
                  <div
                    className="text-3xl font-bold mb-2 transition-all duration-300 group-hover:scale-105"
                    style={{
                      color: selectedMonthScore >= 71
                        ? 'hsl(var(--success))'
                        : selectedMonthScore >= 31
                        ? 'hsl(var(--warning))'
                        : 'hsl(var(--danger))'
                    }}
                  >
                    {selectedMonthScore.toFixed(1)}
                  </div>
                  <div className="text-sm text-gray-500">{selectedMonth} Performance</div>
                  <div className="mt-4 w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all duration-1000"
                      style={{
                        width: `${Math.min(selectedMonthScore, 100)}%`,
                        backgroundColor: selectedMonthScore >= 71
                          ? 'hsl(var(--success))'
                          : selectedMonthScore >= 31
                          ? 'hsl(var(--warning))'
                          : 'hsl(var(--danger))'
                      }}
                    />
                  </div>
                </div>

                {/* Performance Status */}
                <div
                  className="rounded-xl p-6 text-center"
                  style={{
                    backgroundColor: selectedMonthScore >= 71
                      ? 'hsl(var(--success) / 0.05)'
                      : selectedMonthScore >= 31
                      ? 'hsl(var(--warning) / 0.05)'
                      : 'hsl(var(--danger) / 0.05)',
                    border: `1px solid ${selectedMonthScore >= 71
                      ? 'hsl(var(--success) / 0.2)'
                      : selectedMonthScore >= 31
                      ? 'hsl(var(--warning) / 0.2)'
                      : 'hsl(var(--danger) / 0.2)'}`
                  }}
                >
                  <div
                    className="text-sm font-medium mb-1"
                    style={{
                      color: selectedMonthScore >= 71
                        ? 'hsl(var(--success))'
                        : selectedMonthScore >= 31
                        ? 'hsl(var(--warning))'
                        : 'hsl(var(--danger))'
                    }}
                  >
                    {selectedMonthScore >= 71 ? 'Excellent Performance' :
                     selectedMonthScore >= 31 ? 'Needs Improvement' : 'Critical Action Required'}
                  </div>
                  <div className="text-xs text-gray-500">
                    {selectedMonthScore >= 71 ? 'All KPIs meeting targets' :
                     selectedMonthScore >= 31 ? 'Some KPIs below target' : 'Multiple KPIs require attention'}
                  </div>
                </div>
              </div>

              {/* KPI Parameters Chart */}
              <div className="col-span-12 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <KPIParametersChart
                  data={data}
                  selectedMonth={selectedMonth}
                />
              </div>

              {/* Performance Trend - Full Width Bottom Section */}
              <div className="col-span-12 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                <KPITrendLine
                  data={data}
                  selectedMonth={selectedMonth}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EHSAnalysisDashboard;