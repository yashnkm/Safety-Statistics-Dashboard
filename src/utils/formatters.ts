// Utility functions for formatting numbers and text in a user-friendly way

/**
 * Format numbers with proper thousands separators and units
 */
export const formatNumber = (value: number): string => {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}K`;
  }
  return value.toLocaleString();
};

/**
 * Format hours into human-readable format
 */
export const formatHours = (hours: number): string => {
  if (hours >= 8760) { // More than a year
    const years = (hours / 8760).toFixed(1);
    return `${years} years`;
  }
  if (hours >= 168) { // More than a week
    const weeks = (hours / 168).toFixed(1);
    return `${weeks} weeks`;
  }
  if (hours >= 24) { // More than a day
    const days = (hours / 24).toFixed(1);
    return `${days} days`;
  }
  return `${hours.toLocaleString()} hours`;
};

/**
 * Format percentage with proper context
 */
export const formatPercentage = (value: number, total: number): string => {
  if (total === 0) return '0%';
  const percentage = (value / total) * 100;
  return `${percentage.toFixed(1)}%`;
};

/**
 * Get user-friendly explanation for safety metrics
 */
export const getMetricExplanation = (metricType: string): { title: string; description: string; interpretation: string } => {
  const explanations = {
    'man_days': {
      title: 'Total Workforce Days',
      description: 'The number of days worked by all employees combined',
      interpretation: 'Higher numbers indicate more work activity. This helps measure project scale and workforce engagement.'
    },
    'safe_work_hours': {
      title: 'Safe Working Hours',
      description: 'Total hours worked without any safety incidents',
      interpretation: 'Higher numbers are better! This shows your team is working safely and following procedures.'
    },
    'lost_time_injuries': {
      title: 'Lost Time Injuries',
      description: 'Injuries that resulted in time off work',
      interpretation: 'Lower numbers are better. Zero is the goal! These are serious injuries that need immediate attention.'
    },
    'near_miss_reports': {
      title: 'Near Miss Reports',
      description: 'Incidents that could have caused injury but didn\'t',
      interpretation: 'More reports can be good - it shows people are speaking up about potential hazards before they cause harm.'
    },
    'safety_inspections': {
      title: 'Safety Inspections Completed',
      description: 'Regular checks to ensure workplace safety standards',
      interpretation: 'Higher numbers indicate better oversight and proactive safety management.'
    },
    'non_compliances': {
      title: 'Safety Non-Compliances',
      description: 'Issues found where safety rules weren\'t followed',
      interpretation: 'Finding issues is good (shows we\'re checking), but we want to close them quickly to maintain safety.'
    },
    'safety_observations': {
      title: 'Safety Observations',
      description: 'Proactive safety feedback from workers',
      interpretation: 'More observations mean workers are engaged in safety and feel comfortable raising concerns.'
    }
  };

  return explanations[metricType as keyof typeof explanations] || {
    title: 'Safety Metric',
    description: 'Important safety measurement for workplace monitoring',
    interpretation: 'Track this metric to maintain a safe working environment.'
  };
};

/**
 * Calculate and format safety rates in user-friendly terms
 */
export const calculateSafetyRate = (incidents: number, hours: number, rateType: '200k' | '1m' = '200k'): {
  rate: number;
  formattedRate: string;
  explanation: string;
} => {
  const multiplier = rateType === '200k' ? 200000 : 1000000;
  const rate = hours > 0 ? (incidents * multiplier) / hours : 0;

  const explanation = rateType === '200k'
    ? 'This shows how many incidents occur per 200,000 hours worked (roughly 100 workers for 1 year)'
    : 'This shows how many incidents occur per 1,000,000 hours worked';

  return {
    rate,
    formattedRate: rate.toFixed(2),
    explanation
  };
};

/**
 * Get trend indication with user-friendly explanation
 */
export const getTrendExplanation = (current: number, previous: number, metricType: string): {
  trend: 'up' | 'down' | 'stable';
  percentage: string;
  explanation: string;
  isGood: boolean;
} => {
  const change = current - previous;
  const changePercent = previous > 0 ? (change / previous) * 100 : 0;

  let trend: 'up' | 'down' | 'stable' = 'stable';
  if (Math.abs(changePercent) < 5) {
    trend = 'stable';
  } else if (changePercent > 0) {
    trend = 'up';
  } else {
    trend = 'down';
  }

  // Determine if the trend is good based on metric type
  const improvingWhenLower = ['lost_time_injuries', 'non_compliances_raised', 'open_non_compliances'];
  const improvingWhenHigher = ['safe_work_hours', 'safety_inspections', 'near_miss_reports', 'training_completion'];

  let isGood = false;
  if (trend === 'stable') {
    isGood = true; // Stability is generally good
  } else if (improvingWhenLower.includes(metricType)) {
    isGood = trend === 'down';
  } else if (improvingWhenHigher.includes(metricType)) {
    isGood = trend === 'up';
  }

  const explanations = {
    up: `${Math.abs(changePercent).toFixed(1)}% increase from last period`,
    down: `${Math.abs(changePercent).toFixed(1)}% decrease from last period`,
    stable: 'Similar to last period (less than 5% change)'
  };

  return {
    trend,
    percentage: `${changePercent > 0 ? '+' : ''}${changePercent.toFixed(1)}%`,
    explanation: explanations[trend],
    isGood
  };
};

/**
 * Convert technical terms to user-friendly language
 */
export const humanizeLabel = (technicalLabel: string): string => {
  const labelMap = {
    'man_days': 'Total Work Days',
    'safe_work_hours': 'Safe Hours Worked',
    'lost_time_injuries': 'Time-Off Injuries',
    'near_miss_reports': 'Close Call Reports',
    'safety_induction_completed': 'Safety Training Complete',
    'safety_induction_target': 'Safety Training Goal',
    'toolbox_talks': 'Safety Meetings',
    'job_specific_training': 'Job Training Sessions',
    'formal_safety_inspections': 'Official Safety Checks',
    'non_compliances_raised': 'Safety Issues Found',
    'non_compliances_closed': 'Safety Issues Fixed',
    'safety_observations_raised': 'Safety Suggestions Made',
    'safety_observations_closed': 'Safety Suggestions Addressed',
    'mock_drills_conducted': 'Emergency Practice Drills',
    'internal_audits_completed': 'Internal Safety Reviews',
    'swms_count': 'Safe Work Method Statements',
    'first_aid_injuries': 'Minor Injuries (First Aid)',
    'medical_treatment_injuries': 'Injuries Needing Medical Care'
  };

  return labelMap[technicalLabel as keyof typeof labelMap] ||
         technicalLabel.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
};