import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Siren, ClipboardCheck, FileText, Calendar } from 'lucide-react';
import BarChart from '../charts/BarChart';
import { EmergencyAudits } from '../../types/dashboard';

interface EmergencyAuditsSectionProps {
  data: EmergencyAudits[];
  isLoading?: boolean;
}

const EmergencyAuditsSection: React.FC<EmergencyAuditsSectionProps> = ({ data, isLoading }) => {
  if (isLoading || !data.length) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-5 bg-gray-200 rounded w-32"></div>
            </CardHeader>
            <CardContent>
              <div className="h-40 bg-gray-200 rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  // Mock Drills Timeline Data (by month)
  const drillsTimelineData = data.slice(0, 12).reverse().map((item, index) => ({
    month: `Month ${index + 1}`,
    'Mock Drills': item.mock_drills_conducted || 0,
  }));

  const drillsKeys = [
    { key: 'Mock Drills', name: 'Mock Drills Conducted', color: '#ef4444' }
  ];

  // Internal Audits data
  const auditsData = data.slice(0, 6).reverse().map(item => ({
    site: item.site_name || `Site ${item.site_id}`,
    'Internal Audits': item.internal_audits_completed || 0,
  }));

  const auditsKeys = [
    { key: 'Internal Audits', name: 'Internal Audits Completed', color: '#3b82f6' }
  ];

  // Calculate totals
  const totals = data.reduce((acc, curr) => ({
    mockDrills: acc.mockDrills + (curr.mock_drills_conducted || 0),
    internalAudits: acc.internalAudits + (curr.internal_audits_completed || 0),
    swmsCount: acc.swmsCount + (curr.swms_count || 0),
  }), { mockDrills: 0, internalAudits: 0, swmsCount: 0 });

  return (
    <div className="mb-8">
      <div className="flex items-center mb-6">
        <Siren className="w-6 h-6 text-red-500 mr-2" />
        <h2 className="text-2xl font-bold text-gray-900">Emergency & Audits</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Mock Drills Timeline */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Calendar className="w-5 h-5 text-red-500 mr-2" />
              Mock Drills Conducted (Timeline)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <BarChart
                data={drillsTimelineData}
                dataKeys={drillsKeys}
                xAxisKey="month"
                height={240}
              />
            </div>
          </CardContent>
        </Card>

        {/* Safe Work Method Statements */}
        <Card className="bg-green-50 border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <FileText className="w-5 h-5 text-green-600 mr-2" />
              SWMS Count
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-900 mb-2">
                {totals.swmsCount}
              </div>
              <p className="text-sm text-green-600 mb-4">
                Safe Work Method Statements
              </p>

              {/* Trend indicator */}
              <div className="bg-white rounded-lg p-3 border border-green-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-green-600">Current Period</span>
                  <span className="text-xs font-medium text-green-800">+15.2%</span>
                </div>
                <div className="text-lg font-semibold text-green-900">
                  {data[0]?.swms_count || 0}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Internal Audits */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <ClipboardCheck className="w-5 h-5 text-blue-500 mr-2" />
              Internal Audits Completed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <BarChart
                data={auditsData}
                dataKeys={auditsKeys}
                xAxisKey="site"
                height={240}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <Card className="bg-red-50 border-red-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-600">Total Mock Drills</p>
                <p className="text-3xl font-bold text-red-900">
                  {totals.mockDrills}
                </p>
                <p className="text-xs text-red-600 mt-1">
                  Emergency Preparedness
                </p>
              </div>
              <Siren className="w-10 h-10 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">Internal Audits</p>
                <p className="text-3xl font-bold text-blue-900">
                  {totals.internalAudits}
                </p>
                <p className="text-xs text-blue-600 mt-1">
                  Compliance Reviews
                </p>
              </div>
              <ClipboardCheck className="w-10 h-10 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">SWMS Active</p>
                <p className="text-3xl font-bold text-green-900">
                  {data[0]?.swms_count || 0}
                </p>
                <p className="text-xs text-green-600 mt-1">
                  Current Statements
                </p>
              </div>
              <FileText className="w-10 h-10 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EmergencyAuditsSection;