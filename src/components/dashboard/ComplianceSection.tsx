import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { CheckCircle, AlertOctagon, Eye, FileCheck } from 'lucide-react';
import GaugeChart from '../charts/GaugeChart';
import BarChart from '../charts/BarChart';
import LineChart from '../charts/LineChart';
import { ComplianceData } from '../../types/dashboard';
import { getMetricExplanation, humanizeLabel } from '../../utils/formatters';
import Tooltip from '../ui/tooltip';

interface ComplianceSectionProps {
  data: ComplianceData[];
  isLoading?: boolean;
}

const ComplianceSection: React.FC<ComplianceSectionProps> = ({ data, isLoading }) => {
  if (isLoading || !data.length) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-5 bg-gray-200 rounded w-40"></div>
            </CardHeader>
            <CardContent>
              <div className="h-48 bg-gray-200 rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  // Aggregate latest data
  const latestData = data[0] || {};

  // Calculate user-friendly metrics
  const openNonCompliances = Math.max(0, (latestData.non_compliances_raised || 0) - (latestData.non_compliances_closed || 0));
  const openObservations = Math.max(0, (latestData.safety_observations_raised || 0) - (latestData.safety_observations_closed || 0));
  const complianceRate = latestData.non_compliances_raised > 0
    ? ((latestData.non_compliances_closed || 0) / latestData.non_compliances_raised * 100).toFixed(1)
    : '100';

  // Non-Compliances bar chart data with user-friendly labels
  const nonComplianceBarData = data.slice(0, 6).reverse().map(item => ({
    site: item.site_name || `Site ${item.site_id}`,
    'Issues Found': item.non_compliances_raised || 0,
    'Issues Fixed': item.non_compliances_closed || 0,
  }));

  const nonComplianceKeys = [
    { key: 'Issues Found', name: 'Safety Issues Found', color: '#ef4444' },
    { key: 'Issues Fixed', name: 'Safety Issues Fixed', color: '#10b981' }
  ];

  // Safety Observations line chart data with user-friendly labels
  const observationsLineData = data.slice(0, 10).reverse().map((item, index) => ({
    period: `Week ${index + 1}`,
    'Suggestions Made': item.safety_observations_raised || 0,
    'Suggestions Addressed': item.safety_observations_closed || 0,
  }));

  const observationsKeys = [
    { key: 'Suggestions Made', name: 'Safety Suggestions Made', color: '#f59e0b', strokeWidth: 3 },
    { key: 'Suggestions Addressed', name: 'Safety Suggestions Addressed', color: '#10b981', strokeWidth: 3 }
  ];

  return (
    <div className="mb-8">
      <div className="flex items-center mb-6">
        <CheckCircle className="w-6 h-6 text-blue-500 mr-2" />
        <h2 className="text-2xl font-bold text-gray-900">Compliance</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Formal Safety Inspections Gauge */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <FileCheck className="w-5 h-5 text-blue-500 mr-2" />
              Official Safety Checks
              <Tooltip
                title="Safety Inspections"
                content="Regular formal inspections ensure workplace safety standards are being met. More inspections indicate better oversight and proactive safety management."
                variant="info"
              />
            </CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center items-center py-8">
            <GaugeChart
              value={latestData.formal_safety_inspections || 0}
              max={20}
              title="Checks This Month"
              color="#3b82f6"
              size={180}
            />
          </CardContent>
        </Card>

        {/* Non-Compliances Raised & Closed */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <AlertOctagon className="w-5 h-5 text-red-500 mr-2" />
              Safety Issues Found & Fixed
              <Tooltip
                title="Safety Non-Compliances"
                content="Issues found where safety rules weren't followed. Finding issues shows we're checking properly, but we want to fix them quickly to maintain safety."
                variant="info"
              />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <BarChart
                data={nonComplianceBarData}
                dataKeys={nonComplianceKeys}
                xAxisKey="site"
                height={240}
              />
            </div>
          </CardContent>
        </Card>

        {/* Safety Observations */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Eye className="w-5 h-5 text-amber-500 mr-2" />
              Safety Suggestions Made & Addressed
              <Tooltip
                title="Safety Observations"
                content="Proactive safety feedback from workers. More observations mean workers are engaged in safety and feel comfortable raising concerns - this is great!"
                variant="info"
              />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <LineChart
                data={observationsLineData}
                dataKeys={observationsKeys}
                xAxisKey="period"
                height={250}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Summary Cards with User-Friendly Explanations */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-blue-600">Safety Checks This Month</p>
                  <Tooltip
                    content="Regular safety inspections help identify and prevent workplace hazards"
                    variant="info"
                  />
                </div>
                <p className="text-2xl font-bold text-blue-900">
                  {latestData.formal_safety_inspections || 0}
                </p>
                <p className="text-xs text-blue-500">Target: 20 per month</p>
              </div>
              <FileCheck className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className={`border-2 ${openNonCompliances === 0 ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <p className={`text-sm font-medium ${openNonCompliances === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    Outstanding Safety Issues
                  </p>
                  <Tooltip
                    content="Safety issues that have been found but not yet fixed. We want this number to be as low as possible!"
                    variant="info"
                  />
                </div>
                <p className={`text-2xl font-bold ${openNonCompliances === 0 ? 'text-green-900' : 'text-red-900'}`}>
                  {openNonCompliances}
                </p>
                <p className={`text-xs ${openNonCompliances === 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {openNonCompliances === 0 ? 'All issues resolved! 🎉' : `Resolution rate: ${complianceRate}%`}
                </p>
              </div>
              <AlertOctagon className={`w-8 h-8 ${openNonCompliances === 0 ? 'text-green-500' : 'text-red-500'}`} />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-amber-600">Pending Safety Suggestions</p>
                  <Tooltip
                    content="Worker safety suggestions waiting to be addressed. High numbers show good safety engagement!"
                    variant="info"
                  />
                </div>
                <p className="text-2xl font-bold text-amber-900">
                  {openObservations}
                </p>
                <p className="text-xs text-amber-500">
                  {openObservations === 0 ? 'All suggestions addressed!' : 'Great worker engagement!'}
                </p>
              </div>
              <Eye className="w-8 h-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ComplianceSection;