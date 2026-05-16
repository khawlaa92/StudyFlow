import { Router } from 'express';
import { getAttendance, simulateRfidScan } from '../controllers/attendanceController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);
router.get('/', getAttendance);
router.post('/simulate-scan', simulateRfidScan);

export default router;
