import { Teacher, User } from '../models/index.js';
import { comparePassword, hashPassword, signToken } from '../services/authService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/appError.js';

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email } });

  if (!user || !(await comparePassword(password, user.password))) {
    throw new AppError('Invalid email or password', 401);
  }

  res.json({
    success: true,
    token: signToken(user),
    user: {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
      teacherId: user.teacherId || null,
    },
  });
});

export const register = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, password, role, subject, phone, badgeId } = req.body;

  const existingUser = await User.findOne({ where: { email } });

  if (existingUser) {
    throw new AppError('Email already in use', 409);
  }

  let teacherId = null;

  if (role === 'Teacher') {
    let teacher = await Teacher.findOne({ where: { email } });

    if (!teacher) {
      teacher = await Teacher.create({
        firstName,
        lastName,
        email,
        phone: phone || '0000000000',
        subject: subject || 'General Education',
        status: 'Active',
        badgeId: badgeId || `T-${Date.now()}`,
      });
    }

    teacherId = teacher.id;
  }

  const user = await User.create({
    firstName,
    lastName,
    email,
    password: await hashPassword(password),
    role,
    teacherId,
  });

  res.status(201).json({
    success: true,
    token: signToken(user),
    user: {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
      teacherId: user.teacherId || null,
    },
  });
});

export const me = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    user: {
      id: req.user.id,
      firstName: req.user.firstName,
      lastName: req.user.lastName,
      email: req.user.email,
      role: req.user.role,
      teacherId: req.user.teacherId || null,
    },
  });
});
