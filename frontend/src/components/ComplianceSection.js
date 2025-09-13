import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Shield, CheckCircle, XCircle, Eye } from 'lucide-react';
import { fetchComplianceStats } from '../services/api';
import './ComplianceSection.css';

const ComplianceSection = ({ filters }) => {
  const [complianceData, setComplianceData] = useState({
    inspections: { total_inspections: 0, average_score: 0, completed_inspections: 0 },
    nonCompliances: [],
    observations: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadComplianceData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchComplianceStats(filters);
        
        setComplianceData({
          inspections: {
            total_inspections: parseInt(data.inspections?.total_inspections) || 0,
            average_score: parseFloat(data.inspections?.average_score) || 0,
            completed_inspections: parseInt(data.inspections?.completed_inspections) || 0
          },
          nonCompliances: data.nonCompliances || [],
          observations: data.observations || []
        });
      } catch (error) {
        console.error('Error loading compliance data:', error);
        setError('Failed to load compliance statistics');
      } finally {
        setLoading(false);
      }
    };

    loadComplianceData();
  }, [filters]);

  const formatMonth = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const getInspectionGaugeData = () => {
    const score = complianceData.inspections.average_score;
    const percentage = Math.round(score);
    
    return [
      { name: 'Score', value: percentage, color: getScoreColor(percentage) },
      { name: 'Remaining', value: 100 - percentage, color: '#e5e7eb' }
    ];
  };

  const getScoreColor = (score) => {
    if (score >= 90) return '#10b981'; // Green
    if (score >= 75) return '#3b82f6'; // Blue
    if (score >= 60) return '#f59e0b'; // Orange
    return '#ef4444'; // Red
  };

  const formatComplianceData = (data) => {
    return data.map(item => ({
      month: formatMonth(item.month),
      raised: parseInt(item.raised) || 0,
      closed: parseInt(item.closed) || 0
    }));
  };

  const formatObservationData = (data) => {
    return data.map(item => ({
      month: formatMonth(item.month),
      raised: parseInt(item.raised) || 0,
      closed: parseInt(item.closed) || 0
    }));
  };

  if (loading) {
    return (
      <div className="compliance-section">
        <div className="compliance-loading">
          <div className="loading-spinner"></div>
          <p>Loading compliance statistics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="compliance-section">
        <div className="compliance-error">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  const inspectionGaugeData = getInspectionGaugeData();
  const nonComplianceData = formatComplianceData(complianceData.nonCompliances);
  const observationData = formatObservationData(complianceData.observations);
  const inspectionScore = Math.round(complianceData.inspections.average_score);

  return (
    <div className="compliance-section">
      <div className="compliance-grid">
        {/* Formal Safety Inspections - Gauge Chart */}
        <div className="compliance-card">
          <div className="card-header">
            <div className="card-title">
              <Shield size={20} className="text-compliance" />
              <h3>Formal Safety Inspections</h3>
            </div>
            <div className="card-stats">
              <span className="stat-item">
                <strong>{complianceData.inspections.total_inspections}</strong> Total
              </span>
              <span className="stat-item">
                <strong>{complianceData.inspections.completed_inspections}</strong> Completed
              </span>
            </div>
          </div>
          <div className="gauge-container">
            <div className="gauge-chart">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={inspectionGaugeData}
                    cx="50%"
                    cy="50%"
                    startAngle={180}
                    endAngle={0}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={1}
                    dataKey="value"
                  >
                    {inspectionGaugeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="gauge-center">
                <div className="gauge-score">
                  <span className="score-value" style={{ color: getScoreColor(inspectionScore) }}>
                    {inspectionScore}%
                  </span>
                  <span className="score-label">Avg Score</span>
                </div>
              </div>
            </div>
            <div className="gauge-legend">
              <div className="gauge-ranges">
                <div className="range-item">
                  <span className="range-color" style={{ backgroundColor: '#10b981' }}></span>
                  <span>90-100% Excellent</span>
                </div>
                <div className="range-item">
                  <span className="range-color" style={{ backgroundColor: '#3b82f6' }}></span>
                  <span>75-89% Good</span>
                </div>
                <div className="range-item">
                  <span className="range-color" style={{ backgroundColor: '#f59e0b' }}></span>
                  <span>60-74% Fair</span>
                </div>
                <div className="range-item">
                  <span className="range-color" style={{ backgroundColor: '#ef4444' }}></span>
                  <span>&lt;60% Poor</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Non-Compliances Raised & Closed - Bar Chart */}
        <div className="compliance-card">
          <div className="card-header">
            <div className="card-title">
              <XCircle size={20} className="text-incident" />
              <h3>Non-Compliances</h3>
            </div>
            <div className="card-summary">
              <span className="summary-item text-incident">
                Raised: {nonComplianceData.reduce((sum, item) => sum + item.raised, 0)}
              </span>
              <span className="summary-item text-safety">
                Closed: {nonComplianceData.reduce((sum, item) => sum + item.closed, 0)}
              </span>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={nonComplianceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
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
                />
                <Bar dataKey="raised" fill="#ef4444" name="Raised" radius={[2, 2, 0, 0]} />
                <Bar dataKey="closed" fill="#10b981" name="Closed" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Safety Observations - Line Chart */}
        <div className="compliance-card wide-card">
          <div className="card-header">
            <div className="card-title">
              <Eye size={20} className="text-compliance" />
              <h3>Safety Observations Raised & Closed</h3>
            </div>
            <div className="card-summary">
              <span className="summary-item text-compliance">
                Raised: {observationData.reduce((sum, item) => sum + item.raised, 0)}
              </span>
              <span className="summary-item text-safety">
                Closed: {observationData.reduce((sum, item) => sum + item.closed, 0)}
              </span>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={observationData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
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
                />
                <Line 
                  type="monotone" 
                  dataKey="raised" 
                  stroke="#3b82f6" 
                  name="Raised"
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="closed" 
                  stroke="#10b981" 
                  name="Closed"
                  strokeWidth={3}
                  dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplianceSection;