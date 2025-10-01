import { useState, useEffect } from 'react';
import { dashboardApi } from '../lib/api';
import {
  Site,
  SafetyMetrics,
  KPIMetrics,
  TrainingData,
  ComplianceData,
  EmergencyAudits,
  IncidentsData,
  DashboardFilters
} from '../types/dashboard';

interface DashboardData {
  sites: Site[];
  safetyMetrics: SafetyMetrics[];
  trendsData: any[];
  kpiMetrics: KPIMetrics[];
  trainingData: TrainingData[];
  complianceData: ComplianceData[];
  emergencyAudits: EmergencyAudits[];
  incidentsData: IncidentsData[];
}

interface UseDashboardDataReturn {
  data: DashboardData;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useDashboardData = (filters: DashboardFilters): UseDashboardDataReturn => {
  const [data, setData] = useState<DashboardData>({
    sites: [],
    safetyMetrics: [],
    trendsData: [],
    kpiMetrics: [],
    trainingData: [],
    complianceData: [],
    emergencyAudits: [],
    incidentsData: [],
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Debug logging for filters
      console.log('Fetching dashboard data with filters:', filters);

      const [
        sitesResponse,
        safetyMetricsResponse,
        trendsResponse,
        complianceResponse,
        incidentsResponse
      ] = await Promise.all([
        dashboardApi.getSites(),
        dashboardApi.getSafetyMetrics(filters),
        dashboardApi.getTrends(filters),
        dashboardApi.getComplianceData(filters),
        dashboardApi.getIncidentsData(filters),
      ]);

      // Debug logging for responses
      console.log('API Responses:', {
        sites: sitesResponse.data?.data?.length || 0,
        safetyMetrics: safetyMetricsResponse.data?.data?.length || 0,
        filters: filters
      });

      setData({
        sites: sitesResponse.data || [],
        safetyMetrics: safetyMetricsResponse.data || [],
        trendsData: trendsResponse.data || [],
        kpiMetrics: [], // Legacy - keeping for compatibility
        trainingData: [], // Legacy - keeping for compatibility
        complianceData: complianceResponse.data || [],
        emergencyAudits: [], // Legacy - keeping for compatibility
        incidentsData: incidentsResponse.data || [],
      });
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Failed to load dashboard data. Please try again.');

      // Set empty data on API failure
      setData({
        sites: [] as Site[],
        safetyMetrics: [] as SafetyMetrics[],
        trendsData: [] as SafetyMetrics[],
        kpiMetrics: [] as KPIMetrics[],
        trainingData: [] as TrainingData[],
        complianceData: [] as ComplianceData[],
        emergencyAudits: [] as EmergencyAudits[],
        incidentsData: [] as IncidentsData[],
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [
    filters.siteId,
    filters.startDate,
    filters.endDate,
    JSON.stringify(filters.month), // Use JSON.stringify to handle array changes
    filters.year,
    filters.kpiType
  ]);

  return {
    data,
    isLoading,
    error,
    refetch: fetchData,
  };
};