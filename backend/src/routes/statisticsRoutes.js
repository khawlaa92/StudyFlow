import { Router } from 'express';
import { getDashboard, getStatistics } from '../controllers/statisticsController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);
router.get('/dashboard', getDashboard);
router.get('/', getStatistics);

export default router;
