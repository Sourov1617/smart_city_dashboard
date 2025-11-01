import express from 'express';
import {
  getTrafficData,
  getTrafficByZone,
  getTrafficSummary,
  updateTrafficData
} from '../controllers/trafficController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getTrafficData);
router.get('/summary', protect, getTrafficSummary);
router.get('/zone/:zoneId', protect, getTrafficByZone);
router.post('/update', protect, authorize('admin', 'officer'), updateTrafficData);

export default router;
