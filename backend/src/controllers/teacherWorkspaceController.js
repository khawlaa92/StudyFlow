import { Attendance, ClassRoom, Grade, Student, Teacher } from '../models/index.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/appError.js';

const resolveTeacher = async (user) => {
  if (user.teacherId) {
    return Teacher.findByPk(user.teacherId);
  }

  return Teacher.findOne({ where: { email: user.email } });
};

export const getTeacherAttendance = asyncHandler(async (req, res) => {
  const teacher = await resolveTeacher(req.user);

  if (!teacher) {
    throw new AppError('Teacher profile not found', 404);
  }

  const classes = await ClassRoom.findAll({
    where: { teacherId: teacher.id },
    include: [
      {
        model: Student,
        as: 'students',
        include: [{ model: Attendance, as: 'attendanceRecords', limit: 10 }],
      },
    ],
    order: [['name', 'ASC']],
  });

  res.json({
    success: true,
    data: {
      teacher: {
        id: teacher.id,
        name: `${teacher.firstName} ${teacher.lastName}`,
        subject: teacher.subject,
      },
      classes,
    },
  });
});

export const getTeacherGrades = asyncHandler(async (req, res) => {
  const teacher = await resolveTeacher(req.user);

  if (!teacher) {
    throw new AppError('Teacher profile not found', 404);
  }

  const grades = await Grade.findAll({
    where: { teacherId: teacher.id },
    include: [
      { model: Student, as: 'student' },
      { model: ClassRoom, as: 'classroom' },
    ],
    order: [['recordedAt', 'DESC']],
  });

  const classes = await ClassRoom.findAll({
    where: { teacherId: teacher.id },
    include: [{ model: Student, as: 'students' }],
    order: [['name', 'ASC']],
  });

  res.json({
    success: true,
    data: {
      classes,
      grades,
    },
  });
});

export const createTeacherGrade = asyncHandler(async (req, res) => {
  const teacher = await resolveTeacher(req.user);

  if (!teacher) {
    throw new AppError('Teacher profile not found', 404);
  }

  const { studentId, classId, subject, evaluationType, score, maxScore, comment } = req.body;
  const classroom = await ClassRoom.findOne({ where: { id: classId, teacherId: teacher.id } });

  if (!classroom) {
    throw new AppError('Class not available for this teacher', 403);
  }

  const student = await Student.findOne({ where: { id: studentId, classId } });

  if (!student) {
    throw new AppError('Student not found in this class', 404);
  }

  const grade = await Grade.create({
    teacherId: teacher.id,
    studentId,
    classId,
    subject,
    evaluationType,
    score,
    maxScore,
    comment,
  });

  res.status(201).json({ success: true, data: grade });
});

export const updateTeacherGrade = asyncHandler(async (req, res) => {
  const teacher = await resolveTeacher(req.user);

  if (!teacher) {
    throw new AppError('Teacher profile not found', 404);
  }

  const grade = await Grade.findOne({ where: { id: req.params.id, teacherId: teacher.id } });

  if (!grade) {
    throw new AppError('Grade not found', 404);
  }

  await grade.update(req.body);
  res.json({ success: true, data: grade });
});
