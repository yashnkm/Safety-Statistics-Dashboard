import express from 'express';
import {
  getKPIMetrics,
  getTrainingData,
  getComplianceData,
  getEmergencyAudits,
  getIncidentsData,
  getSites
} from '../controllers/dashboardController';

const router = express.Router();

router.get('/kpi-metrics', getKPIMetrics);
router.get('/training', getTrainingData);
router.get('/compliance', getComplianceData);
router.get('/emergency-audits', getEmergencyAudits);
router.get('/incidents', getIncidentsData);
router.get('/sites', getSites);

export default router;