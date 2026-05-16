import { ClassRoom, Teacher } from '../models/index.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/appError.js';

export const getTeachers = asyncHandler(async (req, res) => {
  const teachers = await Teacher.findAll({
    include: [{ model: ClassRoom, as: 'classes' }],
    order: [['createdAt', 'DESC']],
  });

  res.json({ success: true, data: teachers });
});

export const createTeacher = asyncHandler(async (req, res) => {
  const teacher = await Teacher.create(req.body);
  res.status(201).json({ success: true, data: teacher });
});

export const updateTeacher = asyncHandler(async (req, res) => {
  const teacher = await Teacher.findByPk(req.params.id);

  if (!teacher) {
    throw new AppError('Teacher not found', 404);
  }

  await teacher.update(req.body);
  res.json({ success: true, data: teacher });
});

export const deleteTeacher = asyncHandler(async (req, res) => {
  const teacher = await Teacher.findByPk(req.params.id);

  if (!teacher) {
    throw new AppError('Teacher not found', 404);
  }

  await teacher.destroy();
  res.json({ success: true, message: 'Teacher deleted successfully' });
});
