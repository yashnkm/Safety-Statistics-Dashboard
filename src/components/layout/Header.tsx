import React, { useState, useRef, useEffect } from 'react';
import { Shield, Calendar, Building2, Upload, Filter, BarChart3, ChevronDown, X, Check, Plus } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Button } from '../ui/button';
import { Site, DashboardFilters } from '../../types/dashboard';

interface HeaderProps {
  sites: Site[];
  filters: DashboardFilters;
  onFiltersChange: (filters: DashboardFilters) => void;
  onUploadClick?: () => void;
  dashboardView?: 'analysis' | 'overview';
  onDashboardViewChange?: (view: 'analysis' | 'overview') => void;
}

const Header: React.FC<HeaderProps> = ({
  sites,
  filters,
  onFiltersChange,
  onUploadClick,
  dashboardView = 'analysis',
  onDashboardViewChange
}) => {
  const [isMonthDropdownOpen, setIsMonthDropdownOpen] = useState(false);
  const monthDropdownRef = useRef<HTMLDivElement>(null);

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (monthDropdownRef.current && !monthDropdownRef.current.contains(event.target as Node)) {
        setIsMonthDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  const handleSiteChange = (siteId: string) => {
    onFiltersChange({
      ...filters,
      siteId: siteId === 'all' ? undefined : siteId
    });
  };

  const handleDateRangeChange = (range: string) => {
    const today = new Date();
    const startDate = new Date();

    switch (range) {
      case '7days':
        startDate.setDate(today.getDate() - 7);
        break;
      case '30days':
        startDate.setDate(today.getDate() - 30);
        break;
      case '90days':
        startDate.setDate(today.getDate() - 90);
        break;
      default:
        startDate.setDate(today.getDate() - 30);
    }

    onFiltersChange({
      ...filters,
      startDate: startDate.toISOString().split('T')[0],
      endDate: today.toISOString().split('T')[0]
    });
  };

  const handleMonthToggle = (month: string) => {
    const currentSelected = Array.isArray(filters.month) ? filters.month : filters.month ? [filters.month] : [];

    if (month === 'all') {
      onFiltersChange({
        ...filters,
        month: undefined
      });
      return;
    }

    const isSelected = currentSelected.includes(month);
    let newSelection: string[];

    if (isSelected) {
      newSelection = currentSelected.filter(m => m !== month);
    } else {
      newSelection = [...currentSelected, month];
    }

    onFiltersChange({
      ...filters,
      month: newSelection.length === 0 ? undefined : newSelection
    });
  };

  const handleKpiTypeChange = (kpiType: string) => {
    onFiltersChange({
      ...filters,
      kpiType: kpiType as any
    });
  };

  const handleYearChange = (year: string) => {
    onFiltersChange({
      ...filters,
      year: year === 'all' ? undefined : parseInt(year)
    });
  };

  return (
    <header className="bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo and Title at extreme left */}
          <div className="absolute left-4 flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg shadow-lg">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl font-bold text-gray-900 tracking-tight leading-tight">Safety Statistics</h1>
              <p className="text-xs text-gray-500 font-medium leading-tight">Workplace Health & Safety Monitoring</p>
            </div>
          </div>

          {/* Right side controls - centered and spaced properly */}
          <div className="flex items-center space-x-6 ml-auto">
            {/* Dashboard View Toggle */}
            {onDashboardViewChange && (
              <div className="flex items-center space-x-3">
                <span className="text-sm font-medium text-gray-600">Dashboard:</span>
                <div className="flex bg-gray-50 rounded-xl p-1 border border-gray-200">
                  <button
                    onClick={() => onDashboardViewChange('analysis')}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                      dashboardView === 'analysis'
                        ? 'bg-blue-600 text-white shadow-md transform scale-[0.98]'
                        : 'text-gray-600 hover:text-gray-800 hover:bg-white'
                    }`}
                  >
                    EHS Analysis
                  </button>
                  <button
                    onClick={() => onDashboardViewChange('overview')}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                      dashboardView === 'overview'
                        ? 'bg-blue-600 text-white shadow-md transform scale-[0.98]'
                        : 'text-gray-600 hover:text-gray-800 hover:bg-white'
                    }`}
                  >
                    Overview
                  </button>
                </div>
              </div>
            )}

            {/* Filters */}
            <div className="flex items-center space-x-4">
              {/* Filter Group */}
              <div className="flex items-center space-x-3 bg-gray-50/80 rounded-xl px-4 py-2 border border-gray-200/60">
                {/* Year Filter */}
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <Select value={filters.year?.toString() || '2024'} onValueChange={handleYearChange}>
                    <SelectTrigger className="w-20 h-8 border-0 bg-transparent hover:bg-white rounded-lg shadow-none focus:ring-1 focus:ring-blue-500">
                      <SelectValue placeholder="Year" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024">2024</SelectItem>
                      <SelectItem value="2023">2023</SelectItem>
                      <SelectItem value="2022">2022</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-px h-4 bg-gray-300"></div>

                {/* Month Filter */}
                <div className="relative flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <div className="relative" ref={monthDropdownRef}>
                    <button
                      type="button"
                      onClick={() => setIsMonthDropdownOpen(!isMonthDropdownOpen)}
                      className="flex items-center justify-between w-32 h-8 px-3 border-0 bg-transparent hover:bg-white rounded-lg focus:ring-1 focus:ring-blue-500 text-sm transition-all"
                    >
                      <span className="truncate">
                        {!filters.month
                          ? 'All Months'
                          : Array.isArray(filters.month)
                          ? filters.month.length === 1
                            ? filters.month[0].slice(0, 3)
                            : `${filters.month.length} months`
                          : filters.month.slice(0, 3)
                        }
                      </span>
                      <ChevronDown className={`w-3 h-3 ml-1 transition-transform ${isMonthDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isMonthDropdownOpen && (
                      <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                        <div className="p-3">
                          <button
                            type="button"
                            onClick={() => handleMonthToggle('all')}
                            className={`w-full text-left px-3 py-2 text-sm rounded-lg mb-2 ${
                              !filters.month ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-50'
                            }`}
                          >
                            All Months
                          </button>
                          <div className="border-t border-gray-100 pt-2 space-y-1">
                            {months.map((month) => {
                              const currentSelected = Array.isArray(filters.month) ? filters.month : filters.month ? [filters.month] : [];
                              const isSelected = currentSelected.includes(month);
                              return (
                                <button
                                  key={month}
                                  type="button"
                                  onClick={() => handleMonthToggle(month)}
                                  className={`w-full text-left px-3 py-2 text-sm rounded-lg flex items-center justify-between ${
                                    isSelected ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-50'
                                  }`}
                                >
                                  <span>{month}</span>
                                  {isSelected && <Check className="w-4 h-4" />}
                                </button>
                              );
                            })}
                          </div>
                          {Array.isArray(filters.month) && filters.month.length > 0 && (
                            <div className="border-t border-gray-100 pt-2 mt-2">
                              <div className="flex flex-wrap gap-1">
                                {filters.month.map((month) => (
                                  <span
                                    key={month}
                                    className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full cursor-pointer hover:bg-blue-200"
                                    onClick={() => handleMonthToggle(month)}
                                  >
                                    {month.slice(0, 3)}
                                    <X className="w-3 h-3" />
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="w-px h-4 bg-gray-300"></div>

                {/* KPI Type Filter */}
                <div className="flex items-center space-x-2">
                  <BarChart3 className="w-4 h-4 text-blue-600" />
                  <Select value={filters.kpiType || 'all'} onValueChange={handleKpiTypeChange}>
                    <SelectTrigger className="w-32 h-8 border-0 bg-transparent hover:bg-white rounded-lg shadow-none focus:ring-1 focus:ring-blue-500">
                      <SelectValue placeholder="KPI Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All KPIs</SelectItem>
                      <SelectItem value="incidents">Incidents</SelectItem>
                      <SelectItem value="training">Training</SelectItem>
                      <SelectItem value="compliance">Compliance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-px h-4 bg-gray-300"></div>

                {/* Site Filter */}
                <div className="flex items-center space-x-2">
                  <Building2 className="w-4 h-4 text-blue-600" />
                  <Select value={filters.siteId || 'all'} onValueChange={handleSiteChange}>
                    <SelectTrigger className="w-32 h-8 border-0 bg-transparent hover:bg-white rounded-lg shadow-none focus:ring-1 focus:ring-blue-500">
                      <SelectValue placeholder="Select Site" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sites</SelectItem>
                      {sites.map((site) => (
                        <SelectItem key={site.id} value={site.id.toString()}>
                          {site.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-10 px-4 border-gray-200 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 transition-all duration-200"
                  onClick={onUploadClick}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Import Data
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  className="h-10 px-4 border-gray-200 hover:border-green-300 hover:bg-green-50 hover:text-green-700 transition-all duration-200"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Refresh
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;