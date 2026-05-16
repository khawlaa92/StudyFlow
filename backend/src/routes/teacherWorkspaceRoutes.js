import { Router } from 'express';
import {
  createTeacherGrade,
  getTeacherAttendance,
  getTeacherGrades,
  updateTeacherGrade,
} from '../controllers/teacherWorkspaceController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect, authorize('Teacher'));
router.get('/attendance', getTeacherAttendance);
router.get('/grades', getTeacherGrades);
router.post('/grades', createTeacherGrade);
router.put('/grades/:id', updateTeacherGrade);

export default router;
