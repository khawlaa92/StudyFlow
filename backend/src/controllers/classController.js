import { ClassRoom, Student, Teacher } from '../models/index.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/appError.js';

export const getClasses = asyncHandler(async (req, res) => {
  const classes = await ClassRoom.findAll({
    include: [
      { model: Student, as: 'students' },
      { model: Teacher, as: 'teacher' },
    ],
    order: [['name', 'ASC']],
  });

  res.json({ success: true, data: classes });
});

export const createClassRoom = asyncHandler(async (req, res) => {
  const classRoom = await ClassRoom.create(req.body);
  res.status(201).json({ success: true, data: classRoom });
});

export const updateClassRoom = asyncHandler(async (req, res) => {
  const classRoom = await ClassRoom.findByPk(req.params.id);

  if (!classRoom) {
    throw new AppError('Class not found', 404);
  }

  await classRoom.update(req.body);
  res.json({ success: true, data: classRoom });
});

export const deleteClassRoom = asyncHandler(async (req, res) => {
  const classRoom = await ClassRoom.findByPk(req.params.id);

  if (!classRoom) {
    throw new AppError('Class not found', 404);
  }

  await Student.update(
    { classId: null, className: 'Unassigned' },
    { where: { classId: classRoom.id } }
  );

  await classRoom.destroy();
  res.json({ success: true, message: 'Class deleted successfully' });
});
