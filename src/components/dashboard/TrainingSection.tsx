import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { GraduationCap, Users, BookOpen, Target } from 'lucide-react';
import DonutChart from '../charts/DonutChart';
import BarChart from '../charts/BarChart';
import ProgressBar from '../charts/ProgressBar';
import { TrainingData } from '../../types/dashboard';

interface TrainingSectionProps {
  data: TrainingData[];
  isLoading?: boolean;
}

const TrainingSection: React.FC<TrainingSectionProps> = ({ data, isLoading }) => {
  if (isLoading || !data.length) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map((i) => (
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

  // Aggregate data for charts
  const latestData = data[0] || {};

  // Safety Induction Progress
  const inductionProgress = {
    completed: latestData.safety_induction_completed || 0,
    target: latestData.safety_induction_target || 100
  };

  const inductionDonutData = [
    {
      name: 'Completed',
      value: inductionProgress.completed,
      color: '#10b981',
      percentage: Math.round((inductionProgress.completed / inductionProgress.target) * 100)
    },
    {
      name: 'Remaining',
      value: Math.max(0, inductionProgress.target - inductionProgress.completed),
      color: '#e5e7eb',
      percentage: Math.round(((inductionProgress.target - inductionProgress.completed) / inductionProgress.target) * 100)
    }
  ];

  // Training bar chart data
  const trainingBarData = data.slice(0, 6).reverse().map(item => ({
    site: item.site_name || `Site ${item.site_id}`,
    'Tool Box Talks': item.toolbox_talks || 0,
    'Job-Specific Training': item.job_specific_training || 0,
  }));

  const barDataKeys = [
    { key: 'Tool Box Talks', name: 'Tool Box Talks', color: '#3b82f6' },
    { key: 'Job-Specific Training', name: 'Job-Specific Training', color: '#10b981' }
  ];

  // Progress data
  const progressData = {
    current: latestData.training_achieved || 0,
    target: latestData.training_target || 50
  };

  return (
    <div className="mb-8">
      <div className="flex items-center mb-6">
        <GraduationCap className="w-6 h-6 text-safety-primary mr-2" />
        <h2 className="text-2xl font-bold text-gray-900">Training</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
        {/* Safety Induction Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Users className="w-5 h-5 text-safety-primary mr-2" />
              Safety Induction
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48">
              <DonutChart
                data={inductionDonutData}
                centerText={`${Math.round((inductionProgress.completed / inductionProgress.target) * 100)}%`}
                centerSubtext="Complete"
                innerRadius={50}
                outerRadius={80}
              />
            </div>
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600">
                {inductionProgress.completed} of {inductionProgress.target} completed
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Tool Box Talks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <BookOpen className="w-5 h-5 text-blue-500 mr-2" />
              Tool Box Talks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <BarChart
                data={trainingBarData}
                dataKeys={[barDataKeys[0]]}
                xAxisKey="site"
                height={200}
              />
            </div>
          </CardContent>
        </Card>

        {/* Job-Specific Training */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <GraduationCap className="w-5 h-5 text-safety-primary mr-2" />
              Job-Specific Training
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <BarChart
                data={trainingBarData}
                dataKeys={[barDataKeys[1]]}
                xAxisKey="site"
                height={200}
              />
            </div>
          </CardContent>
        </Card>

        {/* Training Targets vs Achieved */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Target className="w-5 h-5 text-amber-500 mr-2" />
              Training Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">
                {progressData.current}
              </div>
              <div className="text-sm text-gray-600">
                Training Sessions Completed
              </div>
            </div>

            <ProgressBar
              label="Overall Progress"
              current={progressData.current}
              target={progressData.target}
              color="#10b981"
              height="h-6"
            />

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
              <div className="text-center">
                <div className="text-lg font-semibold text-green-600">
                  {latestData.toolbox_talks || 0}
                </div>
                <div className="text-xs text-gray-600">
                  Toolbox Talks
                </div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-blue-600">
                  {latestData.job_specific_training || 0}
                </div>
                <div className="text-xs text-gray-600">
                  Job-Specific
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TrainingSection;