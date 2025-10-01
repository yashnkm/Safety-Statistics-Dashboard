import axios from 'axios';
import { DashboardFilters } from '../types/dashboard';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

const formatFiltersForAPI = (filters?: DashboardFilters) => {
  if (!filters) return {};

  const apiFilters = { ...filters };

  // Handle multi-month selection by converting array to comma-separated string
  if (Array.isArray(apiFilters.month)) {
    apiFilters.month = apiFilters.month.join(',');
  }

  return apiFilters;
};

export const dashboardApi = {
  // New safety metrics endpoints
  getSafetyMetrics: (filters?: DashboardFilters) =>
    api.get('/data/metrics', { params: formatFiltersForAPI(filters) }),

  getKPISummary: () =>
    api.get('/data/kpi-summary'),

  getTrends: (filters?: DashboardFilters) =>
    api.get('/data/trends', { params: formatFiltersForAPI(filters) }),

  getComplianceData: (filters?: DashboardFilters) =>
    api.get('/data/compliance', { params: formatFiltersForAPI(filters) }),

  getIncidentsData: (filters?: DashboardFilters) =>
    api.get('/data/incidents', { params: formatFiltersForAPI(filters) }),

  // Legacy endpoints (keeping for compatibility)
  getKPIMetrics: (filters?: DashboardFilters) =>
    api.get('/dashboard/kpi-metrics', { params: formatFiltersForAPI(filters) }),

  getTrainingData: (filters?: DashboardFilters) =>
    api.get('/dashboard/training', { params: formatFiltersForAPI(filters) }),

  getEmergencyAudits: (filters?: DashboardFilters) =>
    api.get('/dashboard/emergency-audits', { params: formatFiltersForAPI(filters) }),

  getSites: () =>
    api.get('/data/sites'),
};

export default api;