import React, { useState } from 'react';
import './App.css';
import Header from './components/layout/Header';
import EHSAnalysisDashboard from './components/dashboard/EHSAnalysisDashboard';
import SafetyKPICards from './components/dashboard/SafetyKPICards';
import SafetyTrendsChart from './components/dashboard/SafetyTrendsChart';
import KPICards from './components/dashboard/KPICards';
import TrainingSection from './components/dashboard/TrainingSection';
import ComplianceSection from './components/dashboard/ComplianceSection';
import EmergencyAuditsSection from './components/dashboard/EmergencyAuditsSection';
import IncidentsSection from './components/dashboard/IncidentsSection';
import { ExcelUpload } from './components/upload/ExcelUpload';
import { useDashboardData } from './hooks/useDashboardData';
import { DashboardFilters } from './types/dashboard';

function App() {
  const [filters, setFilters] = useState<DashboardFilters>({
    siteId: undefined,
    startDate: undefined,
    endDate: undefined,
    month: undefined,
    year: 2024,
    kpiType: 'all',
  });

  const [showUpload, setShowUpload] = useState(false);
  const [dashboardView, setDashboardView] = useState<'analysis' | 'overview'>('analysis');

  const { data, isLoading, error, refetch } = useDashboardData(filters);

  const handleFiltersChange = (newFilters: DashboardFilters) => {
    setFilters(newFilters);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Error Loading Dashboard</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={refetch}
            className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (showUpload) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header
          sites={data.sites}
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onUploadClick={() => setShowUpload(false)}
          dashboardView={dashboardView}
          onDashboardViewChange={setDashboardView}
        />
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="mb-4">
            <button
              onClick={() => setShowUpload(false)}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              ← Back to Dashboard
            </button>
          </div>
          <ExcelUpload />
        </main>
      </div>
    );
  }

  // EHS Analysis Dashboard View
  if (dashboardView === 'analysis') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header
          sites={data.sites}
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onUploadClick={() => setShowUpload(true)}
          dashboardView={dashboardView}
          onDashboardViewChange={setDashboardView}
        />
        <EHSAnalysisDashboard
          data={data.safetyMetrics}
          isLoading={isLoading}
          filters={filters}
          onFiltersChange={handleFiltersChange}
        />
      </div>
    );
  }

  // Overview Dashboard View (Original)
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20">
      <Header
        sites={data.sites}
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onUploadClick={() => setShowUpload(true)}
        dashboardView={dashboardView}
        onDashboardViewChange={setDashboardView}
      />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Dashboard Header */}
        <div className="mb-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
              Safety Performance Overview
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive monitoring of safety metrics, incidents, and compliance across all operations
            </p>
          </div>
        </div>

        {/* Safety KPI Cards */}
        <section className="mb-16">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Key Performance Indicators</h2>
            <p className="text-gray-600">Current status and achievement rates for critical safety metrics</p>
          </div>
          <SafetyKPICards
            data={data.safetyMetrics}
            isLoading={isLoading}
            selectedMonth={filters.month}
            selectedKpiType={filters.kpiType}
          />
        </section>

        {/* Safety Trends Chart */}
        <section className="mb-16">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Performance Trends</h2>
            <p className="text-gray-600">Historical data and trending patterns for safety performance metrics</p>
          </div>
          <SafetyTrendsChart
            data={data.safetyMetrics}
            selectedKpiType={filters.kpiType}
            chartType="line"
          />
        </section>

        {/* Additional Analytics Sections */}
        {data.complianceData.length > 0 && (
          <section className="mb-16">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Compliance Analytics</h2>
              <p className="text-gray-600">Detailed compliance tracking and audit results</p>
            </div>
            <ComplianceSection
              data={data.complianceData}
              isLoading={isLoading}
            />
          </section>
        )}

        {data.incidentsData.length > 0 && (
          <section className="mb-16">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Incident Analysis</h2>
              <p className="text-gray-600">Comprehensive incident reporting and trend analysis</p>
            </div>
            <IncidentsSection
              data={data.incidentsData}
              isLoading={isLoading}
            />
          </section>
        )}
      </main>

      {/* Modern Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-gray-100 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-sm font-medium text-gray-900">
                Safety Statistics Dashboard
              </p>
              <p className="text-xs text-gray-600 mt-1">
                Workplace Health & Safety Monitoring System
              </p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-xs text-gray-500">
                Last updated: {new Date().toLocaleString()}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                © 2024 All rights reserved
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
