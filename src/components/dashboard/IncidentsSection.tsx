import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { AlertTriangle, Heart, Stethoscope, Clock } from 'lucide-react';
import LineChart from '../charts/LineChart';
import BarChart from '../charts/BarChart';
import { IncidentsData } from '../../types/dashboard';

interface IncidentsSectionProps {
  data: IncidentsData[];
  isLoading?: boolean;
}

const IncidentsSection: React.FC<IncidentsSectionProps> = ({ data, isLoading }) => {
  if (isLoading || !data.length) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-5 bg-gray-200 rounded w-32"></div>
            </CardHeader>
            <CardContent>
              <div className="h-48 bg-gray-200 rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  // Near Miss Reports Trend Line
  const nearMissTrendData = data.slice(0, 12).reverse().map((item, index) => ({
    period: `Week ${index + 1}`,
    'Near Miss Reports': item.near_miss_reports || 0,
  }));

  const nearMissKeys = [
    { key: 'Near Miss Reports', name: 'Near Miss Reports', color: '#f59e0b', strokeWidth: 3 }
  ];

  // Injuries Bar Chart Data
  const injuriesBarData = data.slice(0, 8).reverse().map((item, index) => ({
    period: `Period ${index + 1}`,
    'First Aid': item.first_aid_injuries || 0,
    'Medical Treatment': item.medical_treatment_injuries || 0,
  }));

  const injuriesKeys = [
    { key: 'First Aid', name: 'First Aid Injuries', color: '#22c55e' },
    { key: 'Medical Treatment', name: 'Medical Treatment Injuries', color: '#ef4444' }
  ];

  // Calculate totals
  const totals = data.reduce((acc, curr) => ({
    nearMiss: acc.nearMiss + (curr.near_miss_reports || 0),
    firstAid: acc.firstAid + (curr.first_aid_injuries || 0),
    medicalTreatment: acc.medicalTreatment + (curr.medical_treatment_injuries || 0),
    lostTime: acc.lostTime + (curr.lost_time_injuries || 0),
  }), { nearMiss: 0, firstAid: 0, medicalTreatment: 0, lostTime: 0 });

  return (
    <div className="mb-8">
      <div className="flex items-center mb-6">
        <AlertTriangle className="w-6 h-6 text-red-500 mr-2" />
        <h2 className="text-2xl font-bold text-gray-900">Incidents</h2>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-amber-600">Near Miss Reports</p>
                <p className="text-2xl font-bold text-amber-900">{totals.nearMiss}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">First Aid Injuries</p>
                <p className="text-2xl font-bold text-green-900">{totals.firstAid}</p>
              </div>
              <Heart className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-orange-50 border-orange-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-600">Medical Treatment</p>
                <p className="text-2xl font-bold text-orange-900">{totals.medicalTreatment}</p>
              </div>
              <Stethoscope className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-red-50 border-red-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-600">Lost Time Injuries</p>
                <p className="text-2xl font-bold text-red-900">{totals.lostTime}</p>
              </div>
              <Clock className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Near Miss Reports Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <AlertTriangle className="w-5 h-5 text-amber-500 mr-2" />
              Near Miss Reports (Trend)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <LineChart
                data={nearMissTrendData}
                dataKeys={nearMissKeys}
                xAxisKey="period"
                height={250}
              />
            </div>
          </CardContent>
        </Card>

        {/* Injuries Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Heart className="w-5 h-5 text-green-500 mr-2" />
              First Aid & Medical Treatment Injuries
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <BarChart
                data={injuriesBarData}
                dataKeys={injuriesKeys}
                xAxisKey="period"
                height={250}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lost Time Injuries Counter */}
      <Card className="mt-6 bg-gradient-to-r from-red-50 to-red-100 border-red-200">
        <CardContent className="pt-6">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Clock className="w-12 h-12 text-red-500 mr-3" />
              <div>
                <h3 className="text-lg font-semibold text-red-900">Lost Time Injuries</h3>
                <p className="text-sm text-red-600">Critical Safety Metric</p>
              </div>
            </div>

            <div className="text-6xl font-bold text-red-900 mb-2">
              {totals.lostTime}
            </div>

            <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-red-200">
              <div className="text-center">
                <div className="text-xl font-semibold text-red-800">0</div>
                <div className="text-xs text-red-600">Current Month</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-semibold text-red-800">{totals.lostTime}</div>
                <div className="text-xs text-red-600">Total YTD</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-semibold text-green-600">-50%</div>
                <div className="text-xs text-red-600">vs Last Year</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default IncidentsSection;