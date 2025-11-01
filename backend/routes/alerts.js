import express from 'express';
import {
  getAlerts,
  getAlertById,
  createAlert,
  updateAlert,
  addAlertNote,
  deleteAlert,
  getAlertStats
} from '../controllers/alertController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/stats', protect, getAlertStats);
router.get('/', protect, getAlerts);
router.get('/:id', protect, getAlertById);
router.post('/', protect, createAlert);
router.put('/:id', protect, authorize('admin', 'officer'), updateAlert);
router.post('/:id/notes', protect, addAlertNote);
router.delete('/:id', protect, authorize('admin'), deleteAlert);

export default router;
