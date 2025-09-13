import React, { useState, useEffect } from 'react';
import { Calendar, Filter, Shield } from 'lucide-react';
import KPICards from './KPICards';
import TrainingSection from './TrainingSection';
import ComplianceSection from './ComplianceSection';
import EmergencyAuditsSection from './EmergencyAuditsSection';
import IncidentsSection from './IncidentsSection';
import { fetchSites } from '../services/api';
import './SafetyDashboard.css';

const SafetyDashboard = () => {
  const [filters, setFilters] = useState({
    siteId: 'all',
    startDate: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0]
  });
  
  const [sites, setSites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSites = async () => {
      try {
        const sitesData = await fetchSites();
        setSites(sitesData);
      } catch (error) {
        console.error('Error loading sites:', error);
      } finally {
        setLoading(false);
      }
    };

    loadSites();
  }, []);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <Shield className="loading-icon" size={48} />
        <p>Loading Safety Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="safety-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-title">
            <Shield className="header-icon text-safety" size={32} />
            <h1>Safety Statistics Dashboard</h1>
          </div>
          <div className="header-subtitle">
            <p>Workplace Health and Safety Monitoring</p>
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="dashboard-filters">
        <div className="filters-content">
          <div className="filter-group">
            <Filter size={20} />
            <span className="filter-label">Filters:</span>
          </div>
          
          <div className="filter-controls">
            <div className="filter-item">
              <label htmlFor="site-select">Site/Department:</label>
              <select
                id="site-select"
                value={filters.siteId}
                onChange={(e) => handleFilterChange('siteId', e.target.value)}
                className="filter-select"
              >
                <option value="all">All Sites</option>
                {sites.map(site => (
                  <option key={site.id} value={site.id}>
                    {site.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-item">
              <label htmlFor="start-date">Start Date:</label>
              <div className="date-input-wrapper">
                <Calendar size={16} />
                <input
                  id="start-date"
                  type="date"
                  value={filters.startDate}
                  onChange={(e) => handleFilterChange('startDate', e.target.value)}
                  className="filter-date"
                />
              </div>
            </div>

            <div className="filter-item">
              <label htmlFor="end-date">End Date:</label>
              <div className="date-input-wrapper">
                <Calendar size={16} />
                <input
                  id="end-date"
                  type="date"
                  value={filters.endDate}
                  onChange={(e) => handleFilterChange('endDate', e.target.value)}
                  className="filter-date"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dashboard Content */}
      <main className="dashboard-main">
        <div className="dashboard-content">
          {/* KPI Cards */}
          <section className="dashboard-section">
            <KPICards filters={filters} />
          </section>

          {/* Training Section */}
          <section className="dashboard-section">
            <div className="section-header">
              <h2>Training & Development</h2>
            </div>
            <TrainingSection filters={filters} />
          </section>

          {/* Compliance Section */}
          <section className="dashboard-section">
            <div className="section-header">
              <h2>Compliance & Inspections</h2>
            </div>
            <ComplianceSection filters={filters} />
          </section>

          {/* Emergency & Audits Section */}
          <section className="dashboard-section">
            <div className="section-header">
              <h2>Emergency Preparedness & Audits</h2>
            </div>
            <EmergencyAuditsSection filters={filters} />
          </section>

          {/* Incidents Section */}
          <section className="dashboard-section">
            <div className="section-header">
              <h2>Incidents & Safety Events</h2>
            </div>
            <IncidentsSection filters={filters} />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="dashboard-footer">
        <div className="footer-content">
          <p>&copy; 2024 Safety Statistics Dashboard. All rights reserved.</p>
          <p>Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </footer>
    </div>
  );
};

export default SafetyDashboard;