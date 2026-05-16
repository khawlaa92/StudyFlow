import { Router } from 'express';
import { createAlert, getAlerts, updateAlert } from '../controllers/alertController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);
router.get('/', getAlerts);
router.post('/', createAlert);
router.put('/:id', updateAlert);

export default router;
