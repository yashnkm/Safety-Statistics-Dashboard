export interface Site {
  id: number;
  name: string;
  location: string;
  created_at: string;
}

export interface SafetyMetrics {
  id: number;
  month: string;
  year: number;

  // 1. Man days
  man_days_target: number;
  man_days_actual: number;

  // 2. Safe work hours cumulative
  safe_work_hours_target: number;
  safe_work_hours_actual: number;

  // 3. Safety induction
  safety_induction_target: number;
  safety_induction_actual: number;

  // 4. Tool Box talk
  toolbox_talk_target: number;
  toolbox_talk_actual: number;

  // 5. Job specific training
  job_specific_training_target: number;
  job_specific_training_actual: number;

  // 6. Formal safety inspection done
  formal_safety_inspection_target: number;
  formal_safety_inspection_actual: number;

  // 7. Non compliance raised
  non_compliance_raised_target: number;
  non_compliance_raised_actual: number;

  // 8. Non compliance Close
  non_compliance_closed_target: number;
  non_compliance_closed_actual: number;

  // 9. Safety observation raised
  safety_observation_raised_target: number;
  safety_observation_raised_actual: number;

  // 10. Safety observation close
  safety_observation_closed_target: number;
  safety_observation_closed_actual: number;

  // 11. Work permit issued
  work_permit_issued_target: number;
  work_permit_issued_actual: number;

  // 12. Safe work method statement
  safe_work_method_statement_target: number;
  safe_work_method_statement_actual: number;

  // 13. Emergency preparedness Mock drills
  emergency_mock_drills_target: number;
  emergency_mock_drills_actual: number;

  // 14. Internal Audit
  internal_audit_target: number;
  internal_audit_actual: number;

  // 15. Near miss report
  near_miss_report_target: number;
  near_miss_report_actual: number;

  // 16. First Aid injury
  first_aid_injury_target: number;
  first_aid_injury_actual: number;

  // 17. Medical treatment injury
  medical_treatment_injury_target: number;
  medical_treatment_injury_actual: number;

  // 18. Lost time injury
  lost_time_injury_target: number;
  lost_time_injury_actual: number;

  // Legacy fields (keeping for backward compatibility)
  fatality_target: number;
  fatality_actual: number;
  lti_target: number;
  lti_actual: number;
  property_damage_target: number;
  property_damage_actual: number;
  penalty_memo_target: number;
  penalty_memo_actual: number;
  ehs_training_target: number;
  ehs_training_actual: number;
  inspection_target: number;
  inspection_actual: number;
  mock_drill_target: number;
  mock_drill_actual: number;
  walkthrough_target: number;
  walkthrough_actual: number;
  hse_committee_meeting_target: number;
  hse_committee_meeting_actual: number;
  hse_induction_target: number;
  hse_induction_actual: number;
  work_permit_target: number;
  work_permit_actual: number;

  created_at: string;
  updated_at: string;
}

export interface KPIMetrics {
  id: number;
  site_id: number;
  date: string;
  man_days: number;
  safe_work_hours: number;
  lost_time_injuries: number;
  near_miss_reports: number;
  created_at: string;
}

export interface KPICard {
  key: string;
  title: string;
  target: number;
  actual: number;
  achievement: number;
  status: 'success' | 'warning' | 'danger';
  category: 'incidents' | 'training' | 'compliance';
}

export interface TrainingData {
  id: number;
  site_id: number;
  date: string;
  safety_induction_completed: number;
  safety_induction_target: number;
  toolbox_talks: number;
  job_specific_training: number;
  training_target: number;
  training_achieved: number;
  created_at: string;
  site_name?: string;
}

export interface ComplianceData {
  id: number;
  site_id: number;
  date: string;
  formal_safety_inspections: number;
  non_compliances_raised: number;
  non_compliances_closed: number;
  safety_observations_raised: number;
  safety_observations_closed: number;
  created_at: string;
  site_name?: string;
}

export interface EmergencyAudits {
  id: number;
  site_id: number;
  date: string;
  mock_drills_conducted: number;
  internal_audits_completed: number;
  swms_count: number;
  created_at: string;
  site_name?: string;
}

export interface IncidentsData {
  id: number;
  site_id: number;
  date: string;
  near_miss_reports: number;
  first_aid_injuries: number;
  medical_treatment_injuries: number;
  lost_time_injuries: number;
  created_at: string;
  site_name?: string;
}

export interface DashboardFilters {
  siteId?: string;
  startDate?: string;
  endDate?: string;
  month?: string | string[];
  year?: number;
  kpiType?: 'all' | 'incidents' | 'training' | 'compliance';
}