import React, { useState, useEffect } from 'react';
import { Users, Clock, AlertTriangle, FileWarning, TrendingUp, TrendingDown } from 'lucide-react';
import { fetchKPIStats } from '../services/api';
import './KPICards.css';

const KPICards = ({ filters }) => {
  const [kpiData, setKpiData] = useState({
    total_man_days: 0,
    total_safe_hours: 0,
    total_lost_time_injuries: 0,
    total_near_miss_reports: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadKPIData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchKPIStats(filters);
        setKpiData({
          total_man_days: parseInt(data.total_man_days) || 0,
          total_safe_hours: parseFloat(data.total_safe_hours) || 0,
          total_lost_time_injuries: parseInt(data.total_lost_time_injuries) || 0,
          total_near_miss_reports: parseInt(data.total_near_miss_reports) || 0
        });
      } catch (error) {
        console.error('Error loading KPI data:', error);
        setError('Failed to load KPI statistics');
      } finally {
        setLoading(false);
      }
    };

    loadKPIData();
  }, [filters]);

  const formatNumber = (number) => {
    if (number >= 1000000) {
      return (number / 1000000).toFixed(1) + 'M';
    }
    if (number >= 1000) {
      return (number / 1000).toFixed(1) + 'K';
    }
    return number.toLocaleString();
  };

  const formatHours = (hours) => {
    if (hours >= 1000) {
      return (hours / 1000).toFixed(1) + 'K';
    }
    return Math.round(hours).toLocaleString();
  };

  const kpiCards = [
    {
      id: 'man-days',
      title: 'Man Days',
      value: kpiData.total_man_days,
      icon: Users,
      color: 'compliance',
      trend: 'up',
      description: 'Total working days'
    },
    {
      id: 'safe-hours',
      title: 'Safe Work Hours',
      value: kpiData.total_safe_hours,
      icon: Clock,
      color: 'safety',
      trend: 'up',
      description: 'Cumulative safe hours',
      formatter: formatHours
    },
    {
      id: 'lost-time',
      title: 'Lost Time Injuries',
      value: kpiData.total_lost_time_injuries,
      icon: AlertTriangle,
      color: 'incident',
      trend: kpiData.total_lost_time_injuries > 0 ? 'down' : 'neutral',
      description: 'Injuries causing time off'
    },
    {
      id: 'near-miss',
      title: 'Near Miss Reports',
      value: kpiData.total_near_miss_reports,
      icon: FileWarning,
      color: 'warning',
      trend: 'up',
      description: 'Reported near misses'
    }
  ];

  if (loading) {
    return (
      <div className="kpi-cards-container">
        <div className="kpi-loading">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="kpi-card-skeleton">
              <div className="skeleton-header"></div>
              <div className="skeleton-value"></div>
              <div className="skeleton-description"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="kpi-cards-container">
        <div className="kpi-error">
          <AlertTriangle size={24} />
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="kpi-cards-container">
      <div className="kpi-cards-grid">
        {kpiCards.map(card => {
          const Icon = card.icon;
          const displayValue = card.formatter 
            ? card.formatter(card.value) 
            : formatNumber(card.value);
          
          return (
            <div key={card.id} className={`kpi-card kpi-card-${card.color}`}>
              <div className="kpi-card-header">
                <div className={`kpi-icon bg-${card.color}`}>
                  <Icon size={24} />
                </div>
                <div className="kpi-trend">
                  {card.trend === 'up' && <TrendingUp size={16} className="trend-up" />}
                  {card.trend === 'down' && <TrendingDown size={16} className="trend-down" />}
                </div>
              </div>
              
              <div className="kpi-card-body">
                <h3 className="kpi-title">{card.title}</h3>
                <div className="kpi-value">{displayValue}</div>
                <p className="kpi-description">{card.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default KPICards;