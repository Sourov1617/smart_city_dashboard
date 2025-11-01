import express from 'express';
import {
  getWasteData,
  getWasteRoutes,
  getWasteStats,
  updateWasteBin
} from '../controllers/wasteController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getWasteData);
router.get('/routes', protect, getWasteRoutes);
router.get('/stats', protect, getWasteStats);
router.put('/bin/:sensorId', protect, authorize('admin', 'officer'), updateWasteBin);

export default router;
