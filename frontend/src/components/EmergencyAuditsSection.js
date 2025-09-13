import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Zap, ClipboardCheck, FileText, Calendar } from 'lucide-react';
import { fetchEmergencyAuditStats } from '../services/api';
import './EmergencyAuditsSection.css';

const EmergencyAuditsSection = ({ filters }) => {
  const [emergencyData, setEmergencyData] = useState({
    mockDrills: [],
    internalAudits: [],
    swmsRecords: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadEmergencyData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchEmergencyAuditStats(filters);
        
        setEmergencyData({
          mockDrills: data.mockDrills || [],
          internalAudits: data.internalAudits || [],
          swmsRecords: data.swmsRecords || []
        });
      } catch (error) {
        console.error('Error loading emergency audit data:', error);
        setError('Failed to load emergency and audit statistics');
      } finally {
        setLoading(false);
      }
    };

    loadEmergencyData();
  }, [filters]);

  const formatMonth = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const formatMockDrillsData = (data) => {
    return data.map(item => ({
      month: formatMonth(item.month),
      count: parseInt(item.count) || 0,
      avgRating: parseFloat(item.avg_rating) || 0
    }));
  };

  const formatAuditsData = (data) => {
    return data.map(item => ({
      month: formatMonth(item.month),
      count: parseInt(item.count) || 0,
      avgScore: parseFloat(item.avg_score) || 0
    }));
  };

  const formatSWMSData = (data) => {
    return data.map(item => ({
      month: formatMonth(item.month),
      count: parseInt(item.count) || 0
    }));
  };

  if (loading) {
    return (
      <div className="emergency-audits-section">
        <div className="emergency-loading">
          <div className="loading-spinner"></div>
          <p>Loading emergency & audit statistics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="emergency-audits-section">
        <div className="emergency-error">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  const mockDrillsData = formatMockDrillsData(emergencyData.mockDrills);
  const auditsData = formatAuditsData(emergencyData.internalAudits);
  const swmsData = formatSWMSData(emergencyData.swmsRecords);

  const totalDrills = mockDrillsData.reduce((sum, item) => sum + item.count, 0);
  const totalAudits = auditsData.reduce((sum, item) => sum + item.count, 0);
  const totalSWMS = swmsData.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="emergency-audits-section">
      <div className="emergency-grid">
        {/* Mock Drills Timeline */}
        <div className="emergency-card">
          <div className="card-header">
            <div className="card-title">
              <Zap size={20} className="text-warning" />
              <h3>Mock Drills Conducted</h3>
            </div>
            <div className="card-total">
              <span className="total-count">{totalDrills}</span>
              <span className="total-label">Total Drills</span>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={mockDrillsData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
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
                  formatter={(value, name) => {
                    if (name === 'count') return [value, 'Drills Conducted'];
                    if (name === 'avgRating') return [`${value.toFixed(1)}/5`, 'Avg Rating'];
                    return [value, name];
                  }}
                />
                <Bar 
                  dataKey="count" 
                  fill="#f59e0b" 
                  name="count"
                  radius={[4, 4, 0, 0]} 
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="timeline-summary">
            <div className="summary-stats">
              <div className="stat">
                <span className="stat-value">
                  {mockDrillsData.length > 0 
                    ? (mockDrillsData.reduce((sum, item) => sum + item.avgRating, 0) / mockDrillsData.length).toFixed(1)
                    : '0.0'
                  }
                </span>
                <span className="stat-label">Avg Rating</span>
              </div>
              <div className="stat">
                <span className="stat-value">
                  {mockDrillsData.length > 0 
                    ? Math.round(mockDrillsData.reduce((sum, item) => sum + item.count, 0) / mockDrillsData.length)
                    : 0
                  }
                </span>
                <span className="stat-label">Monthly Avg</span>
              </div>
            </div>
          </div>
        </div>

        {/* Internal Audits */}
        <div className="emergency-card">
          <div className="card-header">
            <div className="card-title">
              <ClipboardCheck size={20} className="text-compliance" />
              <h3>Internal Audits Completed</h3>
            </div>
            <div className="card-total">
              <span className="total-count">{totalAudits}</span>
              <span className="total-label">Total Audits</span>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={auditsData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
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
                  formatter={(value, name) => {
                    if (name === 'count') return [value, 'Audits Completed'];
                    if (name === 'avgScore') return [`${value.toFixed(1)}%`, 'Avg Score'];
                    return [value, name];
                  }}
                />
                <Bar 
                  dataKey="count" 
                  fill="#3b82f6" 
                  name="count"
                  radius={[4, 4, 0, 0]} 
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="timeline-summary">
            <div className="summary-stats">
              <div className="stat">
                <span className="stat-value">
                  {auditsData.length > 0 
                    ? (auditsData.reduce((sum, item) => sum + item.avgScore, 0) / auditsData.length).toFixed(1)
                    : '0.0'
                  }%
                </span>
                <span className="stat-label">Avg Score</span>
              </div>
              <div className="stat">
                <span className="stat-value">
                  {auditsData.length > 0 
                    ? Math.round(auditsData.reduce((sum, item) => sum + item.count, 0) / auditsData.length)
                    : 0
                  }
                </span>
                <span className="stat-label">Monthly Avg</span>
              </div>
            </div>
          </div>
        </div>

        {/* SWMS Records Trend */}
        <div className="emergency-card wide-card">
          <div className="card-header">
            <div className="card-title">
              <FileText size={20} className="text-safety" />
              <h3>Safe Work Method Statements (SWMS)</h3>
            </div>
            <div className="card-stats">
              <div className="stat-group">
                <span className="stat-item">
                  <strong>{totalSWMS}</strong> Total Created
                </span>
                <span className="stat-item">
                  <strong>{swmsData.length > 0 ? Math.round(totalSWMS / swmsData.length) : 0}</strong> Monthly Avg
                </span>
              </div>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={swmsData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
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
                  formatter={(value) => [value, 'SWMS Created']}
                />
                <Line 
                  type="monotone" 
                  dataKey="count" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  dot={{ fill: '#10b981', strokeWidth: 2, r: 5 }}
                  activeDot={{ r: 7, stroke: '#10b981', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="swms-indicators">
            <div className="indicator">
              <Calendar size={16} />
              <span>Regular document creation indicates proactive safety planning</span>
            </div>
            <div className="trend-analysis">
              {swmsData.length >= 2 && (
                <span className={`trend ${
                  swmsData[swmsData.length - 1]?.count >= swmsData[swmsData.length - 2]?.count 
                    ? 'trend-up' : 'trend-down'
                }`}>
                  {swmsData[swmsData.length - 1]?.count >= swmsData[swmsData.length - 2]?.count 
                    ? '↗ Increasing trend' : '↘ Decreasing trend'
                  }
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyAuditsSection;