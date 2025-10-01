import express from 'express';
import {
  getMetrics,
  getTrends,
  getCompliance,
  getIncidents,
  getSites
} from '../controllers/dataController';

const router = express.Router();

router.get('/metrics', getMetrics);
router.get('/trends', getTrends);
router.get('/compliance', getCompliance);
router.get('/incidents', getIncidents);
router.get('/sites', getSites);

export default router;