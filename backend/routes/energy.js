import express from 'express';
import {
  getEnergyData,
  getEnergyByZone,
  getEnergySummary,
  compareEnergy
} from '../controllers/energyController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getEnergyData);
router.get('/summary', protect, getEnergySummary);
router.get('/zone/:zoneId', protect, getEnergyByZone);
router.get('/compare', protect, compareEnergy);

export default router;
