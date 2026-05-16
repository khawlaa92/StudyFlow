import { Alert, Student } from '../models/index.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/appError.js';

export const getAlerts = asyncHandler(async (req, res) => {
  const alerts = await Alert.findAll({
    include: [{ model: Student, as: 'student' }],
    order: [['createdAt', 'DESC']],
  });

  res.json({ success: true, data: alerts });
});

export const createAlert = asyncHandler(async (req, res) => {
  const alert = await Alert.create(req.body);
  req.io.emit('alert:new', alert);
  res.status(201).json({ success: true, data: alert });
});

export const updateAlert = asyncHandler(async (req, res) => {
  const alert = await Alert.findByPk(req.params.id);

  if (!alert) {
    throw new AppError('Alert not found', 404);
  }

  await alert.update(req.body);
  res.json({ success: true, data: alert });
});
