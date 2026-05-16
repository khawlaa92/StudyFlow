import { Router } from 'express';
import { createTeacher, deleteTeacher, getTeachers, updateTeacher } from '../controllers/teacherController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);
router.get('/', getTeachers);
router.post('/', authorize('Admin'), createTeacher);
router.put('/:id', authorize('Admin'), updateTeacher);
router.delete('/:id', authorize('Admin'), deleteTeacher);

export default router;
