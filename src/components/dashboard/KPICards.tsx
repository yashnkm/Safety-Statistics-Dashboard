import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Users, Clock, AlertTriangle, FileText } from 'lucide-react';
import { KPIMetrics } from '../../types/dashboard';
import { formatNumber, formatHours, getMetricExplanation, humanizeLabel } from '../../utils/formatters';
import Tooltip from '../ui/tooltip';

interface KPICardsProps {
  data: KPIMetrics[];
  isLoading?: boolean;
}

const KPICards: React.FC<KPICardsProps> = ({ data, isLoading }) => {
  // Calculate totals from data
  const totals = data.reduce(
    (acc, curr) => ({
      manDays: acc.manDays + curr.man_days,
      safeWorkHours: acc.safeWorkHours + curr.safe_work_hours,
      lostTimeInjuries: acc.lostTimeInjuries + curr.lost_time_injuries,
      nearMissReports: acc.nearMissReports + curr.near_miss_reports,
    }),
    { manDays: 0, safeWorkHours: 0, lostTimeInjuries: 0, nearMissReports: 0 }
  );

  const manDaysExplanation = getMetricExplanation('man_days');
  const safeHoursExplanation = getMetricExplanation('safe_work_hours');
  const injuriesExplanation = getMetricExplanation('lost_time_injuries');
  const nearMissExplanation = getMetricExplanation('near_miss_reports');

  const cards = [
    {
      title: manDaysExplanation.title,
      value: formatNumber(totals.manDays),
      icon: Users,
      color: 'bg-blue-500',
      trend: '+5.2%',
      description: `${totals.manDays.toLocaleString()} days total`,
      explanation: manDaysExplanation.interpretation,
      metricType: 'man_days'
    },
    {
      title: safeHoursExplanation.title,
      value: formatNumber(totals.safeWorkHours),
      icon: Clock,
      color: 'bg-safety-primary',
      trend: '+12.8%',
      description: formatHours(totals.safeWorkHours),
      explanation: safeHoursExplanation.interpretation,
      metricType: 'safe_work_hours'
    },
    {
      title: injuriesExplanation.title,
      value: totals.lostTimeInjuries.toString(),
      icon: AlertTriangle,
      color: totals.lostTimeInjuries === 0 ? 'bg-green-500' : 'bg-red-500',
      trend: totals.lostTimeInjuries === 0 ? 'Target achieved!' : '-2.1%',
      description: totals.lostTimeInjuries === 0 ? 'Great work!' : 'Needs attention',
      explanation: injuriesExplanation.interpretation,
      metricType: 'lost_time_injuries'
    },
    {
      title: nearMissExplanation.title,
      value: totals.nearMissReports.toString(),
      icon: FileText,
      color: 'bg-amber-500',
      trend: '+8.4%',
      description: 'Keep reporting!',
      explanation: nearMissExplanation.interpretation,
      metricType: 'near_miss_reports'
    }
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="h-4 bg-gray-200 rounded w-24"></div>
              <div className="h-8 w-8 bg-gray-200 rounded"></div>
            </CardHeader>
            <CardContent>
              <div className="h-8 bg-gray-200 rounded w-16 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-20"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => {
        const Icon = card.icon;
        const isPositive = card.trend.startsWith('+');
        const isZero = card.trend === '0%';

        return (
          <Card key={index} className="relative overflow-hidden hover:shadow-lg transition-shadow duration-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="flex items-center gap-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {card.title}
                </CardTitle>
                <Tooltip
                  title={card.title}
                  content={card.explanation}
                  variant="info"
                />
              </div>
              <div className={`p-2 rounded-lg ${card.color}`}>
                <Icon className="h-5 w-5 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {card.value}
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-gray-500">
                  {card.description}
                </p>
                <span
                  className={`text-xs font-medium px-2 py-1 rounded-full ${
                    isZero
                      ? 'bg-gray-100 text-gray-600'
                      : isPositive && card.title !== 'Lost Time Injuries' && card.title !== 'Near Miss Reports'
                      ? 'bg-green-100 text-green-700'
                      : isPositive && (card.title === 'Lost Time Injuries')
                      ? 'bg-red-100 text-red-700'
                      : card.title === 'Near Miss Reports'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-green-100 text-green-700'
                  }`}
                >
                  {card.trend}
                </span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default KPICards;