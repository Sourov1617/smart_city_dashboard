import express from 'express';
import {
  getDashboardOverview,
  getRealtimeMetrics,
  getAnalytics,
  compareZones
} from '../controllers/dashboardController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/overview', protect, getDashboardOverview);
router.get('/realtime', protect, getRealtimeMetrics);
router.get('/analytics', protect, getAnalytics);
router.get('/compare-zones', protect, compareZones);

export default router;
