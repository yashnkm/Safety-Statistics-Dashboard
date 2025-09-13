const express = require('express');
const router = express.Router();
const {
  getKPIStats,
  getTrainingStats,
  getComplianceStats,
  getEmergencyAuditStats,
  getIncidentStats,
  getSites
} = require('../controllers/dashboardController');

// Dashboard API routes
router.get('/kpi', getKPIStats);
router.get('/training', getTrainingStats);
router.get('/compliance', getComplianceStats);
router.get('/emergency-audits', getEmergencyAuditStats);
router.get('/incidents', getIncidentStats);
router.get('/sites', getSites);

module.exports = router;