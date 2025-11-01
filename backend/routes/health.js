import express from 'express';
import {
  getHealthData,
  getAirQualityIndex,
  getHealthAlerts,
  getEnvironmentalTrends,
  reportHealthIssue
} from '../controllers/healthController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getHealthData);
router.get('/aqi', protect, getAirQualityIndex);
router.get('/alerts', protect, getHealthAlerts);
router.get('/trends', protect, getEnvironmentalTrends);
router.post('/report', protect, reportHealthIssue);

export default router;
