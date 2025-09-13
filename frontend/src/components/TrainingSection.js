import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ProgressBar } from 'recharts';
import { GraduationCap, Target, Users, BookOpen } from 'lucide-react';
import { fetchTrainingStats } from '../services/api';
import './TrainingSection.css';

const TrainingSection = ({ filters }) => {
  const [trainingData, setTrainingData] = useState({
    safetyInduction: { completed: 0, total: 0 },
    toolboxTalks: [],
    jobSpecificTraining: [],
    trainingTargets: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadTrainingData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchTrainingStats(filters);
        
        setTrainingData({
          safetyInduction: {
            completed: parseInt(data.safetyInduction?.completed) || 0,
            total: parseInt(data.safetyInduction?.total) || 0
          },
          toolboxTalks: data.toolboxTalks || [],
          jobSpecificTraining: data.jobSpecificTraining || [],
          trainingTargets: data.trainingTargets || []
        });
      } catch (error) {
        console.error('Error loading training data:', error);
        setError('Failed to load training statistics');
      } finally {
        setLoading(false);
      }
    };

    loadTrainingData();
  }, [filters]);

  const formatMonth = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const formatToolboxData = (data) => {
    return data.map(item => ({
      month: formatMonth(item.month),
      count: parseInt(item.count) || 0
    }));
  };

  const formatJobSpecificData = (data) => {
    return data.map(item => ({
      month: formatMonth(item.month),
      count: parseInt(item.count) || 0
    }));
  };

  const getSafetyInductionData = () => {
    const { completed, total } = trainingData.safetyInduction;
    const pending = total - completed;
    
    return [
      { name: 'Completed', value: completed, color: '#10b981' },
      { name: 'Pending', value: pending, color: '#e5e7eb' }
    ];
  };

  const getTrainingTargetProgress = () => {
    return trainingData.trainingTargets.map(target => {
      const percentage = target.target_count > 0 
        ? Math.round((target.achieved_count / target.target_count) * 100)
        : 0;
      
      return {
        type: target.training_type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
        target: target.target_count,
        achieved: target.achieved_count,
        percentage
      };
    });
  };

  if (loading) {
    return (
      <div className="training-section">
        <div className="training-loading">
          <div className="loading-spinner"></div>
          <p>Loading training statistics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="training-section">
        <div className="training-error">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  const safetyInductionData = getSafetyInductionData();
  const toolboxData = formatToolboxData(trainingData.toolboxTalks);
  const jobSpecificData = formatJobSpecificData(trainingData.jobSpecificTraining);
  const targetProgress = getTrainingTargetProgress();
  const inductionPercentage = trainingData.safetyInduction.total > 0 
    ? Math.round((trainingData.safetyInduction.completed / trainingData.safetyInduction.total) * 100)
    : 0;

  return (
    <div className="training-section">
      <div className="training-grid">
        {/* Safety Induction Progress - Donut Chart */}
        <div className="training-card">
          <div className="card-header">
            <div className="card-title">
              <GraduationCap size={20} className="text-safety" />
              <h3>Safety Induction Progress</h3>
            </div>
            <div className="card-percentage">
              <span className="percentage-value">{inductionPercentage}%</span>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={safetyInductionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  startAngle={90}
                  endAngle={450}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {safetyInductionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [value, 'Employees']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="chart-legend">
              <div className="legend-item">
                <span className="legend-color" style={{ backgroundColor: '#10b981' }}></span>
                <span>Completed: {trainingData.safetyInduction.completed}</span>
              </div>
              <div className="legend-item">
                <span className="legend-color" style={{ backgroundColor: '#e5e7eb' }}></span>
                <span>Pending: {trainingData.safetyInduction.total - trainingData.safetyInduction.completed}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Toolbox Talks - Bar Chart */}
        <div className="training-card">
          <div className="card-header">
            <div className="card-title">
              <Users size={20} className="text-compliance" />
              <h3>Toolbox Talks</h3>
            </div>
            <div className="card-total">
              <span>{toolboxData.reduce((sum, item) => sum + item.count, 0)} Total</span>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={toolboxData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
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
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Job-Specific Training - Bar Chart */}
        <div className="training-card">
          <div className="card-header">
            <div className="card-title">
              <BookOpen size={20} className="text-warning" />
              <h3>Job-Specific Training</h3>
            </div>
            <div className="card-total">
              <span>{jobSpecificData.reduce((sum, item) => sum + item.count, 0)} Total</span>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={jobSpecificData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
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
                <Bar dataKey="count" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Training Targets vs Achieved - Progress Bars */}
        <div className="training-card">
          <div className="card-header">
            <div className="card-title">
              <Target size={20} className="text-safety" />
              <h3>Training Targets vs Achieved</h3>
            </div>
          </div>
          <div className="progress-container">
            {targetProgress.length > 0 ? (
              targetProgress.map((item, index) => (
                <div key={index} className="progress-item">
                  <div className="progress-header">
                    <span className="progress-label">{item.type}</span>
                    <span className="progress-values">
                      {item.achieved}/{item.target} ({item.percentage}%)
                    </span>
                  </div>
                  <div className="progress-bar-wrapper">
                    <div 
                      className="progress-bar-fill" 
                      style={{ 
                        width: `${Math.min(item.percentage, 100)}%`,
                        backgroundColor: item.percentage >= 100 ? '#10b981' : 
                                       item.percentage >= 75 ? '#3b82f6' : 
                                       item.percentage >= 50 ? '#f59e0b' : '#ef4444'
                      }}
                    />
                  </div>
                </div>
              ))
            ) : (
              <div className="no-data">
                <p>No training targets data available</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainingSection;