const db = require('../models/database');

// Get KPI statistics
const getKPIStats = async (req, res) => {
  try {
    const { site_id, start_date, end_date } = req.query;
    
    let query = `
      SELECT 
        SUM(man_days) as total_man_days,
        SUM(safe_work_hours) as total_safe_hours,
        SUM(lost_time_injuries) as total_lost_time_injuries,
        SUM(near_miss_reports) as total_near_miss_reports
      FROM kpi_statistics 
      WHERE 1=1
    `;
    
    const params = [];
    let paramCount = 1;
    
    if (site_id && site_id !== 'all') {
      query += ` AND site_id = $${paramCount}`;
      params.push(site_id);
      paramCount++;
    }
    
    if (start_date) {
      query += ` AND date >= $${paramCount}`;
      params.push(start_date);
      paramCount++;
    }
    
    if (end_date) {
      query += ` AND date <= $${paramCount}`;
      params.push(end_date);
      paramCount++;
    }
    
    const result = await db.query(query, params);
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching KPI stats:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get training statistics
const getTrainingStats = async (req, res) => {
  try {
    const { site_id, start_date, end_date } = req.query;
    
    // Safety Induction Progress
    let inductionQuery = `
      SELECT 
        COUNT(*) FILTER (WHERE status = 'completed') as completed,
        COUNT(*) as total
      FROM training_records 
      WHERE training_type = 'safety_induction'
    `;
    
    // Toolbox Talks
    let toolboxQuery = `
      SELECT 
        DATE_TRUNC('month', completion_date) as month,
        COUNT(*) as count
      FROM training_records 
      WHERE training_type = 'toolbox_talk' AND completion_date IS NOT NULL
    `;
    
    // Job-Specific Training
    let jobSpecificQuery = `
      SELECT 
        DATE_TRUNC('month', completion_date) as month,
        COUNT(*) as count
      FROM training_records 
      WHERE training_type = 'job_specific' AND completion_date IS NOT NULL
    `;
    
    // Training Targets vs Achieved
    let targetsQuery = `
      SELECT 
        training_type,
        SUM(target_count) as target,
        SUM(achieved_count) as achieved
      FROM training_targets 
      WHERE year = EXTRACT(YEAR FROM CURRENT_DATE)
    `;
    
    const params = [];
    let paramCount = 1;
    
    if (site_id && site_id !== 'all') {
      const siteCondition = ` AND site_id = $${paramCount}`;
      inductionQuery += siteCondition;
      toolboxQuery += siteCondition;
      jobSpecificQuery += siteCondition;
      targetsQuery += siteCondition;
      params.push(site_id);
      paramCount++;
    }
    
    toolboxQuery += ` GROUP BY DATE_TRUNC('month', completion_date) ORDER BY month`;
    jobSpecificQuery += ` GROUP BY DATE_TRUNC('month', completion_date) ORDER BY month`;
    targetsQuery += ` GROUP BY training_type`;
    
    const [induction, toolbox, jobSpecific, targets] = await Promise.all([
      db.query(inductionQuery, params.length ? [params[0]] : []),
      db.query(toolboxQuery, params.length ? [params[0]] : []),
      db.query(jobSpecificQuery, params.length ? [params[0]] : []),
      db.query(targetsQuery, params.length ? [params[0]] : [])
    ]);
    
    res.json({
      safetyInduction: induction.rows[0],
      toolboxTalks: toolbox.rows,
      jobSpecificTraining: jobSpecific.rows,
      trainingTargets: targets.rows
    });
  } catch (error) {
    console.error('Error fetching training stats:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get compliance statistics
const getComplianceStats = async (req, res) => {
  try {
    const { site_id } = req.query;
    
    // Formal Safety Inspections
    let inspectionsQuery = `
      SELECT 
        COUNT(*) as total_inspections,
        AVG(score) as average_score,
        COUNT(*) FILTER (WHERE status = 'completed') as completed_inspections
      FROM safety_inspections
      WHERE inspection_date >= CURRENT_DATE - INTERVAL '12 months'
    `;
    
    // Non-Compliances Raised & Closed
    let nonCompliancesQuery = `
      SELECT 
        DATE_TRUNC('month', raised_date) as month,
        COUNT(*) as raised,
        COUNT(*) FILTER (WHERE status = 'closed') as closed
      FROM non_compliances 
      WHERE raised_date >= CURRENT_DATE - INTERVAL '12 months'
    `;
    
    // Safety Observations
    let observationsQuery = `
      SELECT 
        DATE_TRUNC('month', observation_date) as month,
        COUNT(*) as raised,
        COUNT(*) FILTER (WHERE status = 'closed') as closed
      FROM safety_observations 
      WHERE observation_date >= CURRENT_DATE - INTERVAL '12 months'
    `;
    
    const params = [];
    
    if (site_id && site_id !== 'all') {
      inspectionsQuery += ' AND site_id = $1';
      nonCompliancesQuery += ' AND site_id = $1';
      observationsQuery += ' AND site_id = $1';
      params.push(site_id);
    }
    
    nonCompliancesQuery += ' GROUP BY DATE_TRUNC(\'month\', raised_date) ORDER BY month';
    observationsQuery += ' GROUP BY DATE_TRUNC(\'month\', observation_date) ORDER BY month';
    
    const [inspections, nonCompliances, observations] = await Promise.all([
      db.query(inspectionsQuery, params),
      db.query(nonCompliancesQuery, params),
      db.query(observationsQuery, params)
    ]);
    
    res.json({
      inspections: inspections.rows[0],
      nonCompliances: nonCompliances.rows,
      observations: observations.rows
    });
  } catch (error) {
    console.error('Error fetching compliance stats:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get emergency & audits statistics
const getEmergencyAuditStats = async (req, res) => {
  try {
    const { site_id } = req.query;
    
    // Mock Drills
    let drillsQuery = `
      SELECT 
        DATE_TRUNC('month', drill_date) as month,
        COUNT(*) as count,
        AVG(success_rating) as avg_rating
      FROM mock_drills 
      WHERE drill_date >= CURRENT_DATE - INTERVAL '12 months'
    `;
    
    // Internal Audits
    let auditsQuery = `
      SELECT 
        DATE_TRUNC('month', audit_date) as month,
        COUNT(*) as count,
        AVG(score) as avg_score
      FROM internal_audits 
      WHERE audit_date >= CURRENT_DATE - INTERVAL '12 months'
    `;
    
    // SWMS Records
    let swmsQuery = `
      SELECT 
        DATE_TRUNC('month', created_date) as month,
        COUNT(*) as count
      FROM swms_records 
      WHERE created_date >= CURRENT_DATE - INTERVAL '12 months'
    `;
    
    const params = [];
    
    if (site_id && site_id !== 'all') {
      drillsQuery += ' AND site_id = $1';
      auditsQuery += ' AND site_id = $1';
      swmsQuery += ' AND site_id = $1';
      params.push(site_id);
    }
    
    drillsQuery += ' GROUP BY DATE_TRUNC(\'month\', drill_date) ORDER BY month';
    auditsQuery += ' GROUP BY DATE_TRUNC(\'month\', audit_date) ORDER BY month';
    swmsQuery += ' GROUP BY DATE_TRUNC(\'month\', created_date) ORDER BY month';
    
    const [drills, audits, swms] = await Promise.all([
      db.query(drillsQuery, params),
      db.query(auditsQuery, params),
      db.query(swmsQuery, params)
    ]);
    
    res.json({
      mockDrills: drills.rows,
      internalAudits: audits.rows,
      swmsRecords: swms.rows
    });
  } catch (error) {
    console.error('Error fetching emergency audit stats:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get incidents statistics
const getIncidentStats = async (req, res) => {
  try {
    const { site_id } = req.query;
    
    // Near Miss Reports Trend
    let nearMissQuery = `
      SELECT 
        DATE_TRUNC('month', incident_date) as month,
        COUNT(*) as count
      FROM incidents 
      WHERE incident_type = 'near_miss' 
        AND incident_date >= CURRENT_DATE - INTERVAL '12 months'
    `;
    
    // First Aid Injuries
    let firstAidQuery = `
      SELECT 
        DATE_TRUNC('month', incident_date) as month,
        COUNT(*) as count
      FROM incidents 
      WHERE incident_type = 'first_aid' 
        AND incident_date >= CURRENT_DATE - INTERVAL '12 months'
    `;
    
    // Medical Treatment Injuries
    let medicalTreatmentQuery = `
      SELECT 
        DATE_TRUNC('month', incident_date) as month,
        COUNT(*) as count
      FROM incidents 
      WHERE incident_type = 'medical_treatment' 
        AND incident_date >= CURRENT_DATE - INTERVAL '12 months'
    `;
    
    // Lost Time Injuries
    let lostTimeQuery = `
      SELECT 
        COUNT(*) as total_count,
        SUM(days_lost) as total_days_lost
      FROM incidents 
      WHERE incident_type = 'lost_time' 
        AND incident_date >= CURRENT_DATE - INTERVAL '12 months'
    `;
    
    const params = [];
    
    if (site_id && site_id !== 'all') {
      nearMissQuery += ' AND site_id = $1';
      firstAidQuery += ' AND site_id = $1';
      medicalTreatmentQuery += ' AND site_id = $1';
      lostTimeQuery += ' AND site_id = $1';
      params.push(site_id);
    }
    
    nearMissQuery += ' GROUP BY DATE_TRUNC(\'month\', incident_date) ORDER BY month';
    firstAidQuery += ' GROUP BY DATE_TRUNC(\'month\', incident_date) ORDER BY month';
    medicalTreatmentQuery += ' GROUP BY DATE_TRUNC(\'month\', incident_date) ORDER BY month';
    
    const [nearMiss, firstAid, medicalTreatment, lostTime] = await Promise.all([
      db.query(nearMissQuery, params),
      db.query(firstAidQuery, params),
      db.query(medicalTreatmentQuery, params),
      db.query(lostTimeQuery, params)
    ]);
    
    res.json({
      nearMissReports: nearMiss.rows,
      firstAidInjuries: firstAid.rows,
      medicalTreatmentInjuries: medicalTreatment.rows,
      lostTimeInjuries: lostTime.rows[0]
    });
  } catch (error) {
    console.error('Error fetching incident stats:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get all sites for filter dropdown
const getSites = async (req, res) => {
  try {
    const result = await db.query('SELECT id, name, location FROM sites ORDER BY name');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching sites:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getKPIStats,
  getTrainingStats,
  getComplianceStats,
  getEmergencyAuditStats,
  getIncidentStats,
  getSites
};