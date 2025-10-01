import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import {
  AlertTriangle,
  Shield,
  HardHat,
  Clipboard,
  Users,
  Search,
  Activity,
  CheckCircle,
  FileText,
  Briefcase,
  AlertCircle,
  Clock,
  UserCheck,
  MessageSquare,
  GraduationCap,
  ClipboardCheck,
  XCircle,
  Eye,
  FileCheck,
  Siren,
  FileSearch,
  Zap,
  Heart,
  Stethoscope,
  Calendar
} from 'lucide-react';
import { SafetyMetrics } from '../../types/dashboard';

interface SafetyKPICardsProps {
  data: SafetyMetrics[];
  isLoading?: boolean;
  selectedMonth?: string | string[];
  selectedKpiType?: string;
}

interface KPICardData {
  key: string;
  title: string;
  target: number;
  actual: number;
  achievement: number;
  status: 'success' | 'warning' | 'danger';
  category: 'operational' | 'training' | 'compliance' | 'incidents' | 'observations';
  icon: React.ElementType;
  description: string;
}

const SafetyKPICards: React.FC<SafetyKPICardsProps> = ({
  data,
  isLoading,
  selectedMonth,
  selectedKpiType = 'all'
}) => {

  const calculateKPICards = (): KPICardData[] => {
    if (!data || data.length === 0) return [];

    // Aggregate data across all months or filter by selected month(s)
    const filteredData = selectedMonth
      ? Array.isArray(selectedMonth)
        ? data.filter(item => selectedMonth.includes(item.month))
        : data.filter(item => item.month === selectedMonth)
      : data;

    if (filteredData.length === 0) return [];

    // Calculate totals/averages for all 18 safety metrics
    const totals = filteredData.reduce((acc, curr) => ({
      // New 18 safety metrics
      man_days_target: acc.man_days_target + curr.man_days_target,
      man_days_actual: acc.man_days_actual + curr.man_days_actual,
      safe_work_hours_target: acc.safe_work_hours_target + curr.safe_work_hours_target,
      safe_work_hours_actual: acc.safe_work_hours_actual + curr.safe_work_hours_actual,
      safety_induction_target: acc.safety_induction_target + curr.safety_induction_target,
      safety_induction_actual: acc.safety_induction_actual + curr.safety_induction_actual,
      toolbox_talk_target: acc.toolbox_talk_target + curr.toolbox_talk_target,
      toolbox_talk_actual: acc.toolbox_talk_actual + curr.toolbox_talk_actual,
      job_specific_training_target: acc.job_specific_training_target + curr.job_specific_training_target,
      job_specific_training_actual: acc.job_specific_training_actual + curr.job_specific_training_actual,
      formal_safety_inspection_target: acc.formal_safety_inspection_target + curr.formal_safety_inspection_target,
      formal_safety_inspection_actual: acc.formal_safety_inspection_actual + curr.formal_safety_inspection_actual,
      non_compliance_raised_target: acc.non_compliance_raised_target + curr.non_compliance_raised_target,
      non_compliance_raised_actual: acc.non_compliance_raised_actual + curr.non_compliance_raised_actual,
      non_compliance_closed_target: acc.non_compliance_closed_target + curr.non_compliance_closed_target,
      non_compliance_closed_actual: acc.non_compliance_closed_actual + curr.non_compliance_closed_actual,
      safety_observation_raised_target: acc.safety_observation_raised_target + curr.safety_observation_raised_target,
      safety_observation_raised_actual: acc.safety_observation_raised_actual + curr.safety_observation_raised_actual,
      safety_observation_closed_target: acc.safety_observation_closed_target + curr.safety_observation_closed_target,
      safety_observation_closed_actual: acc.safety_observation_closed_actual + curr.safety_observation_closed_actual,
      work_permit_issued_target: acc.work_permit_issued_target + curr.work_permit_issued_target,
      work_permit_issued_actual: acc.work_permit_issued_actual + curr.work_permit_issued_actual,
      safe_work_method_statement_target: acc.safe_work_method_statement_target + curr.safe_work_method_statement_target,
      safe_work_method_statement_actual: acc.safe_work_method_statement_actual + curr.safe_work_method_statement_actual,
      emergency_mock_drills_target: acc.emergency_mock_drills_target + curr.emergency_mock_drills_target,
      emergency_mock_drills_actual: acc.emergency_mock_drills_actual + curr.emergency_mock_drills_actual,
      internal_audit_target: acc.internal_audit_target + curr.internal_audit_target,
      internal_audit_actual: acc.internal_audit_actual + curr.internal_audit_actual,
      near_miss_report_target: acc.near_miss_report_target + curr.near_miss_report_target,
      near_miss_report_actual: acc.near_miss_report_actual + curr.near_miss_report_actual,
      first_aid_injury_target: acc.first_aid_injury_target + curr.first_aid_injury_target,
      first_aid_injury_actual: acc.first_aid_injury_actual + curr.first_aid_injury_actual,
      medical_treatment_injury_target: acc.medical_treatment_injury_target + curr.medical_treatment_injury_target,
      medical_treatment_injury_actual: acc.medical_treatment_injury_actual + curr.medical_treatment_injury_actual,
      lost_time_injury_target: acc.lost_time_injury_target + curr.lost_time_injury_target,
      lost_time_injury_actual: acc.lost_time_injury_actual + curr.lost_time_injury_actual,

      // Legacy fields (keeping for backward compatibility)
      fatality_target: acc.fatality_target + curr.fatality_target,
      fatality_actual: acc.fatality_actual + curr.fatality_actual,
      lti_target: acc.lti_target + curr.lti_target,
      lti_actual: acc.lti_actual + curr.lti_actual,
      property_damage_target: acc.property_damage_target + curr.property_damage_target,
      property_damage_actual: acc.property_damage_actual + curr.property_damage_actual,
      penalty_memo_target: acc.penalty_memo_target + curr.penalty_memo_target,
      penalty_memo_actual: acc.penalty_memo_actual + curr.penalty_memo_actual,
      ehs_training_target: acc.ehs_training_target + curr.ehs_training_target,
      ehs_training_actual: acc.ehs_training_actual + curr.ehs_training_actual,
      inspection_target: acc.inspection_target + curr.inspection_target,
      inspection_actual: acc.inspection_actual + curr.inspection_actual,
      mock_drill_target: acc.mock_drill_target + curr.mock_drill_target,
      mock_drill_actual: acc.mock_drill_actual + curr.mock_drill_actual,
      walkthrough_target: acc.walkthrough_target + curr.walkthrough_target,
      walkthrough_actual: acc.walkthrough_actual + curr.walkthrough_actual,
      hse_committee_meeting_target: acc.hse_committee_meeting_target + curr.hse_committee_meeting_target,
      hse_committee_meeting_actual: acc.hse_committee_meeting_actual + curr.hse_committee_meeting_actual,
      hse_induction_target: acc.hse_induction_target + curr.hse_induction_target,
      hse_induction_actual: acc.hse_induction_actual + curr.hse_induction_actual,
      work_permit_target: acc.work_permit_target + curr.work_permit_target,
      work_permit_actual: acc.work_permit_actual + curr.work_permit_actual,
    }), {
      // New 18 safety metrics
      man_days_target: 0, man_days_actual: 0,
      safe_work_hours_target: 0, safe_work_hours_actual: 0,
      safety_induction_target: 0, safety_induction_actual: 0,
      toolbox_talk_target: 0, toolbox_talk_actual: 0,
      job_specific_training_target: 0, job_specific_training_actual: 0,
      formal_safety_inspection_target: 0, formal_safety_inspection_actual: 0,
      non_compliance_raised_target: 0, non_compliance_raised_actual: 0,
      non_compliance_closed_target: 0, non_compliance_closed_actual: 0,
      safety_observation_raised_target: 0, safety_observation_raised_actual: 0,
      safety_observation_closed_target: 0, safety_observation_closed_actual: 0,
      work_permit_issued_target: 0, work_permit_issued_actual: 0,
      safe_work_method_statement_target: 0, safe_work_method_statement_actual: 0,
      emergency_mock_drills_target: 0, emergency_mock_drills_actual: 0,
      internal_audit_target: 0, internal_audit_actual: 0,
      near_miss_report_target: 0, near_miss_report_actual: 0,
      first_aid_injury_target: 0, first_aid_injury_actual: 0,
      medical_treatment_injury_target: 0, medical_treatment_injury_actual: 0,
      lost_time_injury_target: 0, lost_time_injury_actual: 0,

      // Legacy fields (keeping for backward compatibility)
      fatality_target: 0, fatality_actual: 0,
      lti_target: 0, lti_actual: 0,
      property_damage_target: 0, property_damage_actual: 0,
      penalty_memo_target: 0, penalty_memo_actual: 0,
      ehs_training_target: 0, ehs_training_actual: 0,
      inspection_target: 0, inspection_actual: 0,
      mock_drill_target: 0, mock_drill_actual: 0,
      walkthrough_target: 0, walkthrough_actual: 0,
      hse_committee_meeting_target: 0, hse_committee_meeting_actual: 0,
      hse_induction_target: 0, hse_induction_actual: 0,
      work_permit_target: 0, work_permit_actual: 0,
    });

    const calculateAchievement = (actual: number, target: number): number => {
      if (target === 0) return actual === 0 ? 100 : 0;
      return Math.round((actual / target) * 100);
    };

    const getStatus = (achievement: number, isIncident: boolean = false): 'success' | 'warning' | 'danger' => {
      if (isIncident) {
        // For incidents, lower is better
        if (achievement === 0) return 'success';
        if (achievement <= 50) return 'warning';
        return 'danger';
      } else {
        // For training/compliance, higher is better
        if (achievement >= 100) return 'success';
        if (achievement >= 80) return 'warning';
        return 'danger';
      }
    };

    const allCards: KPICardData[] = [
      // === OPERATIONAL METRICS ===
      {
        key: 'man_days',
        title: 'Man Days',
        target: totals.man_days_target,
        actual: totals.man_days_actual,
        achievement: calculateAchievement(totals.man_days_actual, totals.man_days_target),
        status: getStatus(calculateAchievement(totals.man_days_actual, totals.man_days_target)),
        category: 'operational',
        icon: Users,
        description: `${totals.man_days_actual}/${totals.man_days_target} man days achieved`
      },
      {
        key: 'safe_work_hours',
        title: 'Safe Work Hours (Cumulative)',
        target: totals.safe_work_hours_target,
        actual: totals.safe_work_hours_actual,
        achievement: calculateAchievement(totals.safe_work_hours_actual, totals.safe_work_hours_target),
        status: getStatus(calculateAchievement(totals.safe_work_hours_actual, totals.safe_work_hours_target)),
        category: 'operational',
        icon: Clock,
        description: `${totals.safe_work_hours_actual.toLocaleString()}/${totals.safe_work_hours_target.toLocaleString()} hours logged`
      },

      // === TRAINING METRICS ===
      {
        key: 'safety_induction',
        title: 'Safety Induction',
        target: totals.safety_induction_target,
        actual: totals.safety_induction_actual,
        achievement: calculateAchievement(totals.safety_induction_actual, totals.safety_induction_target),
        status: getStatus(calculateAchievement(totals.safety_induction_actual, totals.safety_induction_target)),
        category: 'training',
        icon: UserCheck,
        description: `${totals.safety_induction_actual}/${totals.safety_induction_target} personnel inducted`
      },
      {
        key: 'toolbox_talk',
        title: 'Tool Box Talk',
        target: totals.toolbox_talk_target,
        actual: totals.toolbox_talk_actual,
        achievement: calculateAchievement(totals.toolbox_talk_actual, totals.toolbox_talk_target),
        status: getStatus(calculateAchievement(totals.toolbox_talk_actual, totals.toolbox_talk_target)),
        category: 'training',
        icon: MessageSquare,
        description: `${totals.toolbox_talk_actual}/${totals.toolbox_talk_target} talks conducted`
      },
      {
        key: 'job_specific_training',
        title: 'Job Specific Training',
        target: totals.job_specific_training_target,
        actual: totals.job_specific_training_actual,
        achievement: calculateAchievement(totals.job_specific_training_actual, totals.job_specific_training_target),
        status: getStatus(calculateAchievement(totals.job_specific_training_actual, totals.job_specific_training_target)),
        category: 'training',
        icon: GraduationCap,
        description: `${totals.job_specific_training_actual}/${totals.job_specific_training_target} training sessions completed`
      },

      // === COMPLIANCE METRICS ===
      {
        key: 'formal_safety_inspection',
        title: 'Formal Safety Inspection Done',
        target: totals.formal_safety_inspection_target,
        actual: totals.formal_safety_inspection_actual,
        achievement: calculateAchievement(totals.formal_safety_inspection_actual, totals.formal_safety_inspection_target),
        status: getStatus(calculateAchievement(totals.formal_safety_inspection_actual, totals.formal_safety_inspection_target)),
        category: 'compliance',
        icon: ClipboardCheck,
        description: `${totals.formal_safety_inspection_actual}/${totals.formal_safety_inspection_target} inspections completed`
      },
      {
        key: 'non_compliance_raised',
        title: 'Non Compliance Raised',
        target: totals.non_compliance_raised_target,
        actual: totals.non_compliance_raised_actual,
        achievement: calculateAchievement(totals.non_compliance_raised_actual, totals.non_compliance_raised_target),
        status: getStatus(calculateAchievement(totals.non_compliance_raised_actual, totals.non_compliance_raised_target)),
        category: 'compliance',
        icon: XCircle,
        description: `${totals.non_compliance_raised_actual}/${totals.non_compliance_raised_target} issues identified`
      },
      {
        key: 'non_compliance_closed',
        title: 'Non Compliance Close',
        target: totals.non_compliance_closed_target,
        actual: totals.non_compliance_closed_actual,
        achievement: calculateAchievement(totals.non_compliance_closed_actual, totals.non_compliance_closed_target),
        status: getStatus(calculateAchievement(totals.non_compliance_closed_actual, totals.non_compliance_closed_target)),
        category: 'compliance',
        icon: CheckCircle,
        description: `${totals.non_compliance_closed_actual}/${totals.non_compliance_closed_target} issues resolved`
      },
      {
        key: 'work_permit_issued',
        title: 'Work Permit Issued',
        target: totals.work_permit_issued_target,
        actual: totals.work_permit_issued_actual,
        achievement: calculateAchievement(totals.work_permit_issued_actual, totals.work_permit_issued_target),
        status: getStatus(calculateAchievement(totals.work_permit_issued_actual, totals.work_permit_issued_target)),
        category: 'compliance',
        icon: FileCheck,
        description: `${totals.work_permit_issued_actual}/${totals.work_permit_issued_target} permits issued`
      },
      {
        key: 'safe_work_method_statement',
        title: 'Safe Work Method Statement',
        target: totals.safe_work_method_statement_target,
        actual: totals.safe_work_method_statement_actual,
        achievement: calculateAchievement(totals.safe_work_method_statement_actual, totals.safe_work_method_statement_target),
        status: getStatus(calculateAchievement(totals.safe_work_method_statement_actual, totals.safe_work_method_statement_target)),
        category: 'compliance',
        icon: FileText,
        description: `${totals.safe_work_method_statement_actual}/${totals.safe_work_method_statement_target} statements prepared`
      },
      {
        key: 'emergency_mock_drills',
        title: 'Emergency Preparedness Mock Drills',
        target: totals.emergency_mock_drills_target,
        actual: totals.emergency_mock_drills_actual,
        achievement: calculateAchievement(totals.emergency_mock_drills_actual, totals.emergency_mock_drills_target),
        status: getStatus(calculateAchievement(totals.emergency_mock_drills_actual, totals.emergency_mock_drills_target)),
        category: 'compliance',
        icon: Siren,
        description: `${totals.emergency_mock_drills_actual}/${totals.emergency_mock_drills_target} drills conducted`
      },
      {
        key: 'internal_audit',
        title: 'Internal Audit',
        target: totals.internal_audit_target,
        actual: totals.internal_audit_actual,
        achievement: calculateAchievement(totals.internal_audit_actual, totals.internal_audit_target),
        status: getStatus(calculateAchievement(totals.internal_audit_actual, totals.internal_audit_target)),
        category: 'compliance',
        icon: FileSearch,
        description: `${totals.internal_audit_actual}/${totals.internal_audit_target} audits completed`
      },

      // === OBSERVATIONS & INCIDENTS ===
      {
        key: 'safety_observation_raised',
        title: 'Safety Observation Raised',
        target: totals.safety_observation_raised_target,
        actual: totals.safety_observation_raised_actual,
        achievement: calculateAchievement(totals.safety_observation_raised_actual, totals.safety_observation_raised_target),
        status: getStatus(calculateAchievement(totals.safety_observation_raised_actual, totals.safety_observation_raised_target)),
        category: 'observations',
        icon: Eye,
        description: `${totals.safety_observation_raised_actual}/${totals.safety_observation_raised_target} observations reported`
      },
      {
        key: 'safety_observation_closed',
        title: 'Safety Observation Close',
        target: totals.safety_observation_closed_target,
        actual: totals.safety_observation_closed_actual,
        achievement: calculateAchievement(totals.safety_observation_closed_actual, totals.safety_observation_closed_target),
        status: getStatus(calculateAchievement(totals.safety_observation_closed_actual, totals.safety_observation_closed_target)),
        category: 'observations',
        icon: CheckCircle,
        description: `${totals.safety_observation_closed_actual}/${totals.safety_observation_closed_target} observations closed`
      },
      {
        key: 'near_miss_report',
        title: 'Near Miss Report',
        target: totals.near_miss_report_target,
        actual: totals.near_miss_report_actual,
        achievement: calculateAchievement(totals.near_miss_report_actual, totals.near_miss_report_target),
        status: getStatus(calculateAchievement(totals.near_miss_report_actual, totals.near_miss_report_target)),
        category: 'observations',
        icon: Zap,
        description: `${totals.near_miss_report_actual}/${totals.near_miss_report_target} near miss reports`
      },

      // === INCIDENT METRICS (lower is better) ===
      {
        key: 'first_aid_injury',
        title: 'First Aid Injury',
        target: totals.first_aid_injury_target,
        actual: totals.first_aid_injury_actual,
        achievement: calculateAchievement(totals.first_aid_injury_actual, totals.first_aid_injury_target),
        status: getStatus(calculateAchievement(totals.first_aid_injury_actual, totals.first_aid_injury_target), true),
        category: 'incidents',
        icon: Heart,
        description: totals.first_aid_injury_actual <= totals.first_aid_injury_target ? 'Within acceptable range' : 'Above target'
      },
      {
        key: 'medical_treatment_injury',
        title: 'Medical Treatment Injury',
        target: totals.medical_treatment_injury_target,
        actual: totals.medical_treatment_injury_actual,
        achievement: calculateAchievement(totals.medical_treatment_injury_actual, totals.medical_treatment_injury_target),
        status: getStatus(calculateAchievement(totals.medical_treatment_injury_actual, totals.medical_treatment_injury_target), true),
        category: 'incidents',
        icon: Stethoscope,
        description: totals.medical_treatment_injury_actual <= totals.medical_treatment_injury_target ? 'Controlled' : 'Needs attention'
      },
      {
        key: 'lost_time_injury',
        title: 'Lost Time Injury',
        target: totals.lost_time_injury_target,
        actual: totals.lost_time_injury_actual,
        achievement: calculateAchievement(totals.lost_time_injury_actual, totals.lost_time_injury_target),
        status: getStatus(calculateAchievement(totals.lost_time_injury_actual, totals.lost_time_injury_target), true),
        category: 'incidents',
        icon: AlertTriangle,
        description: totals.lost_time_injury_actual === 0 ? 'Zero lost time injuries' : 'Requires immediate attention'
      }
    ];

    // Filter by KPI type with updated categories
    if (selectedKpiType && selectedKpiType !== 'all') {
      // Map legacy filter values to new categories
      const categoryMap: { [key: string]: string[] } = {
        'training': ['training'],
        'compliance': ['compliance', 'operational'],
        'incidents': ['incidents', 'observations']
      };

      const allowedCategories = categoryMap[selectedKpiType] || [selectedKpiType];
      return allCards.filter(card => allowedCategories.includes(card.category));
    }

    return allCards;
  };

  const cards = calculateKPICards();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="h-4 bg-gray-200 rounded w-24"></div>
              <div className="h-8 w-8 bg-gray-200 rounded"></div>
            </CardHeader>
            <CardContent>
              <div className="h-8 bg-gray-200 rounded w-16 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-20 mb-2"></div>
              <div className="h-2 bg-gray-200 rounded w-full"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (cards.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No safety metrics data available</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
      {cards.map((card) => {
        const Icon = card.icon;
        const isUnderperforming = card.status === 'danger';
        const isWarning = card.status === 'warning';

        return (
          <Card
            key={card.key}
            className="group relative overflow-hidden bg-white/80 backdrop-blur-sm border-0 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            {/* Status Indicator */}
            <div className={`absolute top-0 left-0 w-full h-1 ${
              card.status === 'success' ? 'bg-green-500' :
              card.status === 'warning' ? 'bg-yellow-500' :
              'bg-red-500'
            }`}></div>

            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`p-3 rounded-xl ${
                    card.status === 'success' ? 'bg-green-50' :
                    card.status === 'warning' ? 'bg-yellow-50' :
                    'bg-red-50'
                  }`}>
                    <Icon className={`h-5 w-5 ${
                      card.status === 'success' ? 'text-green-600' :
                      card.status === 'warning' ? 'text-yellow-600' :
                      'text-red-600'
                    }`} />
                  </div>
                  <div>
                    <CardTitle className="text-sm font-semibold text-gray-900 leading-tight">
                      {card.title}
                    </CardTitle>
                    <p className="text-xs text-gray-500 mt-1">
                      {card.category.charAt(0).toUpperCase() + card.category.slice(1)}
                    </p>
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="space-y-4">
                {/* Main Metrics */}
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-3xl font-bold text-gray-900">{card.actual}</div>
                    <div className="text-xs text-gray-500 font-medium">Current</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-gray-600">{card.target}</div>
                    <div className="text-xs text-gray-500 font-medium">Target</div>
                  </div>
                </div>

                {/* Achievement Badge */}
                <div className="flex items-center justify-between">
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                    card.status === 'success' ? 'bg-green-100 text-green-800' :
                    card.status === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {card.achievement}%
                  </div>
                  <div className={`text-xs font-semibold ${
                    card.status === 'success' ? 'text-green-600' :
                    card.status === 'warning' ? 'text-yellow-600' :
                    'text-red-600'
                  }`}>
                    {card.status === 'success' ? 'On Track' :
                     card.status === 'warning' ? 'At Risk' : 'Critical'}
                  </div>
                </div>

                {/* Modern Progress Bar */}
                <div className="space-y-2">
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        card.status === 'success' ? 'bg-gradient-to-r from-green-400 to-green-600' :
                        card.status === 'warning' ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' :
                        'bg-gradient-to-r from-red-400 to-red-600'
                      }`}
                      style={{ width: `${Math.min(card.achievement, 100)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-gray-600 leading-relaxed">
                  {card.description}
                </p>
              </div>

              {/* Alert Indicator */}
              {isUnderperforming && (
                <div className="absolute top-3 right-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default SafetyKPICards;