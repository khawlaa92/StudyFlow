import { Router } from 'express';
import { getBracelets, receiveTelemetry, scanBracelet, updateBracelet } from '../controllers/braceletController.js';
import { protect, protectBraceletDevice } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/telemetry', protectBraceletDevice, receiveTelemetry);

router.use(protect);
router.get('/', getBracelets);
router.put('/:id', updateBracelet);
router.post('/scan', scanBracelet);

export default router;
