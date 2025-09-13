import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AlertTriangle, Heart, Stethoscope, Clock } from 'lucide-react';
import { fetchIncidentStats } from '../services/api';
import './IncidentsSection.css';

const IncidentsSection = ({ filters }) => {
  const [incidentData, setIncidentData] = useState({
    nearMissReports: [],
    firstAidInjuries: [],
    medicalTreatmentInjuries: [],
    lostTimeInjuries: { total_count: 0, total_days_lost: 0 }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadIncidentData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchIncidentStats(filters);
        
        setIncidentData({
          nearMissReports: data.nearMissReports || [],
          firstAidInjuries: data.firstAidInjuries || [],
          medicalTreatmentInjuries: data.medicalTreatmentInjuries || [],
          lostTimeInjuries: {
            total_count: parseInt(data.lostTimeInjuries?.total_count) || 0,
            total_days_lost: parseInt(data.lostTimeInjuries?.total_days_lost) || 0
          }
        });
      } catch (error) {
        console.error('Error loading incident data:', error);
        setError('Failed to load incident statistics');
      } finally {
        setLoading(false);
      }
    };

    loadIncidentData();
  }, [filters]);

  const formatMonth = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const formatTrendData = (data) => {
    return data.map(item => ({
      month: formatMonth(item.month),
      count: parseInt(item.count) || 0
    }));
  };

  if (loading) {
    return (
      <div className="incidents-section">
        <div className="incidents-loading">
          <div className="loading-spinner"></div>
          <p>Loading incident statistics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="incidents-section">
        <div className="incidents-error">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  const nearMissData = formatTrendData(incidentData.nearMissReports);
  const firstAidData = formatTrendData(incidentData.firstAidInjuries);
  const medicalTreatmentData = formatTrendData(incidentData.medicalTreatmentInjuries);

  const totalNearMiss = nearMissData.reduce((sum, item) => sum + item.count, 0);
  const totalFirstAid = firstAidData.reduce((sum, item) => sum + item.count, 0);
  const totalMedicalTreatment = medicalTreatmentData.reduce((sum, item) => sum + item.count, 0);

  const getSeverityColor = (type) => {
    switch (type) {
      case 'near-miss': return '#f59e0b';
      case 'first-aid': return '#10b981';
      case 'medical-treatment': return '#3b82f6';
      case 'lost-time': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <div className="incidents-section">
      <div className="incidents-grid">
        {/* Near Miss Reports Trend */}
        <div className="incident-card">
          <div className="card-header">
            <div className="card-title">
              <AlertTriangle size={20} className="text-warning" />
              <h3>Near Miss Reports</h3>
            </div>
            <div className="card-total">
              <span className="total-count" style={{ color: getSeverityColor('near-miss') }}>
                {totalNearMiss}
              </span>
              <span className="total-label">Total Reports</span>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={nearMissData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  formatter={(value) => [value, 'Near Miss Reports']}
                />
                <Line 
                  type="monotone" 
                  dataKey="count" 
                  stroke={getSeverityColor('near-miss')}
                  strokeWidth={3}
                  dot={{ fill: getSeverityColor('near-miss'), strokeWidth: 2, r: 5 }}
                  activeDot={{ r: 7, stroke: getSeverityColor('near-miss'), strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="incident-insight">
            <div className="insight-icon">
              <AlertTriangle size={16} />
            </div>
            <p>Near miss reporting indicates proactive safety culture</p>
          </div>
        </div>

        {/* First Aid Injuries */}
        <div className="incident-card">
          <div className="card-header">
            <div className="card-title">
              <Heart size={20} className="text-safety" />
              <h3>First Aid Injuries</h3>
            </div>
            <div className="card-total">
              <span className="total-count" style={{ color: getSeverityColor('first-aid') }}>
                {totalFirstAid}
              </span>
              <span className="total-label">Total Injuries</span>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={firstAidData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  formatter={(value) => [value, 'First Aid Injuries']}
                />
                <Bar 
                  dataKey="count" 
                  fill={getSeverityColor('first-aid')}
                  radius={[4, 4, 0, 0]} 
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="severity-indicator">
            <div className="severity-badge low-severity">
              <span>Low Severity</span>
            </div>
          </div>
        </div>

        {/* Medical Treatment Injuries */}
        <div className="incident-card">
          <div className="card-header">
            <div className="card-title">
              <Stethoscope size={20} className="text-compliance" />
              <h3>Medical Treatment Injuries</h3>
            </div>
            <div className="card-total">
              <span className="total-count" style={{ color: getSeverityColor('medical-treatment') }}>
                {totalMedicalTreatment}
              </span>
              <span className="total-label">Total Injuries</span>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={medicalTreatmentData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  formatter={(value) => [value, 'Medical Treatment Injuries']}
                />
                <Bar 
                  dataKey="count" 
                  fill={getSeverityColor('medical-treatment')}
                  radius={[4, 4, 0, 0]} 
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="severity-indicator">
            <div className="severity-badge medium-severity">
              <span>Medium Severity</span>
            </div>
          </div>
        </div>

        {/* Lost Time Injuries */}
        <div className="incident-card lost-time-card">
          <div className="card-header">
            <div className="card-title">
              <Clock size={20} className="text-incident" />
              <h3>Lost Time Injuries</h3>
            </div>
            <div className="severity-indicator">
              <div className="severity-badge high-severity">
                <span>High Severity</span>
              </div>
            </div>
          </div>
          
          <div className="lost-time-stats">
            <div className="stat-box">
              <div className="stat-icon">
                <AlertTriangle size={24} style={{ color: getSeverityColor('lost-time') }} />
              </div>
              <div className="stat-content">
                <div className="stat-value">
                  {incidentData.lostTimeInjuries.total_count}
                </div>
                <div className="stat-label">Total Incidents</div>
              </div>
            </div>

            <div className="stat-box">
              <div className="stat-icon">
                <Clock size={24} style={{ color: getSeverityColor('lost-time') }} />
              </div>
              <div className="stat-content">
                <div className="stat-value">
                  {incidentData.lostTimeInjuries.total_days_lost}
                </div>
                <div className="stat-label">Days Lost</div>
              </div>
            </div>

            <div className="stat-box">
              <div className="stat-icon">
                <div className="avg-icon">AVG</div>
              </div>
              <div className="stat-content">
                <div className="stat-value">
                  {incidentData.lostTimeInjuries.total_count > 0 
                    ? Math.round(incidentData.lostTimeInjuries.total_days_lost / incidentData.lostTimeInjuries.total_count)
                    : 0
                  }
                </div>
                <div className="stat-label">Avg Days/Incident</div>
              </div>
            </div>
          </div>

          <div className="lost-time-alert">
            <div className="alert-content">
              <AlertTriangle size={16} />
              <span>
                {incidentData.lostTimeInjuries.total_count === 0 
                  ? 'Excellent! No lost time injuries recorded.'
                  : 'Focus on prevention to reduce lost time incidents.'
                }
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Statistics */}
      <div className="incidents-summary">
        <div className="summary-header">
          <h3>Incident Summary</h3>
        </div>
        <div className="summary-grid">
          <div className="summary-item">
            <div className="summary-icon" style={{ backgroundColor: getSeverityColor('near-miss') + '20' }}>
              <AlertTriangle size={20} style={{ color: getSeverityColor('near-miss') }} />
            </div>
            <div className="summary-content">
              <span className="summary-count">{totalNearMiss}</span>
              <span className="summary-label">Near Miss</span>
            </div>
          </div>
          
          <div className="summary-item">
            <div className="summary-icon" style={{ backgroundColor: getSeverityColor('first-aid') + '20' }}>
              <Heart size={20} style={{ color: getSeverityColor('first-aid') }} />
            </div>
            <div className="summary-content">
              <span className="summary-count">{totalFirstAid}</span>
              <span className="summary-label">First Aid</span>
            </div>
          </div>
          
          <div className="summary-item">
            <div className="summary-icon" style={{ backgroundColor: getSeverityColor('medical-treatment') + '20' }}>
              <Stethoscope size={20} style={{ color: getSeverityColor('medical-treatment') }} />
            </div>
            <div className="summary-content">
              <span className="summary-count">{totalMedicalTreatment}</span>
              <span className="summary-label">Medical Treatment</span>
            </div>
          </div>
          
          <div className="summary-item">
            <div className="summary-icon" style={{ backgroundColor: getSeverityColor('lost-time') + '20' }}>
              <Clock size={20} style={{ color: getSeverityColor('lost-time') }} />
            </div>
            <div className="summary-content">
              <span className="summary-count">{incidentData.lostTimeInjuries.total_count}</span>
              <span className="summary-label">Lost Time</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IncidentsSection;