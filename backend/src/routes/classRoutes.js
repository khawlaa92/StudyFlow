import { Router } from 'express';
import { getClasses, createClassRoom, updateClassRoom, deleteClassRoom } from '../controllers/classController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);
router.get('/', getClasses);
router.post('/', authorize('Admin'), createClassRoom);
router.put('/:id', authorize('Admin'), updateClassRoom);
router.delete('/:id', authorize('Admin'), deleteClassRoom);

export default router;
