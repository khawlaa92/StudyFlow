import { ClassRoom, Student } from '../models/index.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/appError.js';
import { Op } from '../utils/queryOperators.js';

const resolveClassAssignment = async (payload) => {
  if (!payload.className) {
    return { ...payload, classId: null, className: 'Unassigned' };
  }

  const classroom = await ClassRoom.findOne({ where: { name: payload.className } });

  return {
    ...payload,
    classId: classroom?.id || null,
  };
};

export const getStudents = asyncHandler(async (req, res) => {
  const { search = '', className } = req.query;
  const students = await Student.findAll({
    where: {
      ...(search
        ? {
            [Op.or]: [
              { firstName: { [Op.like]: `%${search}%` } },
              { lastName: { [Op.like]: `%${search}%` } },
              { className: { [Op.like]: `%${search}%` } },
              { braceletId: { [Op.like]: `%${search}%` } },
            ],
          }
        : {}),
      ...(className ? { className } : {}),
    },
    include: [{ model: ClassRoom, as: 'classroom' }],
    order: [['createdAt', 'DESC']],
  });

  res.json({ success: true, data: students });
});

export const getStudentById = asyncHandler(async (req, res) => {
  const student = await Student.findByPk(req.params.id, {
    include: [{ model: ClassRoom, as: 'classroom' }],
  });

  if (!student) {
    throw new AppError('Student not found', 404);
  }

  res.json({ success: true, data: student });
});

export const createStudent = asyncHandler(async (req, res) => {
  const student = await Student.create(await resolveClassAssignment(req.body));
  res.status(201).json({ success: true, data: student });
});

export const updateStudent = asyncHandler(async (req, res) => {
  const student = await Student.findByPk(req.params.id);

  if (!student) {
    throw new AppError('Student not found', 404);
  }

  await student.update(await resolveClassAssignment(req.body));
  res.json({ success: true, data: student });
});

export const deleteStudent = asyncHandler(async (req, res) => {
  const student = await Student.findByPk(req.params.id);

  if (!student) {
    throw new AppError('Student not found', 404);
  }

  await student.destroy();
  res.json({ success: true, message: 'Student deleted successfully' });
});
