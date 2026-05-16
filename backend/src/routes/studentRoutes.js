import { Router } from 'express';
import { body } from 'express-validator';
import {
  createStudent,
  deleteStudent,
  getStudentById,
  getStudents,
  updateStudent,
} from '../controllers/studentController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.use(protect);

router.get('/', getStudents);
router.get('/:id', getStudentById);
router.post(
  '/',
  authorize('Admin'),
  [
    body('firstName').notEmpty(),
    body('lastName').notEmpty(),
    body('className').notEmpty(),
    body('braceletId').notEmpty(),
    body('parentPhone').notEmpty(),
    validate,
  ],
  createStudent
);
router.put('/:id', authorize('Admin'), updateStudent);
router.delete('/:id', authorize('Admin'), deleteStudent);

export default router;
