const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
    this.name = 'ApiError';
  }
}

const fetchWithErrorHandling = async (url, options = {}) => {
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new ApiError(
        errorData.message || `HTTP error! status: ${response.status}`,
        response.status
      );
    }

    return await response.json();
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(`Network error: ${error.message}`, 0);
  }
};

const buildQueryString = (params) => {
  const queryParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      queryParams.append(key, value);
    }
  });
  
  return queryParams.toString();
};

// API Functions
export const fetchKPIStats = async (filters = {}) => {
  const queryString = buildQueryString({
    site_id: filters.siteId,
    start_date: filters.startDate,
    end_date: filters.endDate,
  });
  
  const url = `${API_BASE_URL}/dashboard/kpi${queryString ? `?${queryString}` : ''}`;
  return fetchWithErrorHandling(url);
};

export const fetchTrainingStats = async (filters = {}) => {
  const queryString = buildQueryString({
    site_id: filters.siteId,
    start_date: filters.startDate,
    end_date: filters.endDate,
  });
  
  const url = `${API_BASE_URL}/dashboard/training${queryString ? `?${queryString}` : ''}`;
  return fetchWithErrorHandling(url);
};

export const fetchComplianceStats = async (filters = {}) => {
  const queryString = buildQueryString({
    site_id: filters.siteId,
    start_date: filters.startDate,
    end_date: filters.endDate,
  });
  
  const url = `${API_BASE_URL}/dashboard/compliance${queryString ? `?${queryString}` : ''}`;
  return fetchWithErrorHandling(url);
};

export const fetchEmergencyAuditStats = async (filters = {}) => {
  const queryString = buildQueryString({
    site_id: filters.siteId,
    start_date: filters.startDate,
    end_date: filters.endDate,
  });
  
  const url = `${API_BASE_URL}/dashboard/emergency-audits${queryString ? `?${queryString}` : ''}`;
  return fetchWithErrorHandling(url);
};

export const fetchIncidentStats = async (filters = {}) => {
  const queryString = buildQueryString({
    site_id: filters.siteId,
    start_date: filters.startDate,
    end_date: filters.endDate,
  });
  
  const url = `${API_BASE_URL}/dashboard/incidents${queryString ? `?${queryString}` : ''}`;
  return fetchWithErrorHandling(url);
};

export const fetchSites = async () => {
  const url = `${API_BASE_URL}/dashboard/sites`;
  return fetchWithErrorHandling(url);
};

// Health check function
export const checkApiHealth = async () => {
  const url = `${API_BASE_URL}/health`;
  return fetchWithErrorHandling(url);
};