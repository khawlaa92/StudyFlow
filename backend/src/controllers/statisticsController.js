import { Alert, Attendance, Notification } from '../models/index.js';
import { getDashboardStatistics } from '../services/statisticsService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getDashboard = asyncHandler(async (req, res) => {
  const data = await getDashboardStatistics();
  res.json({ success: true, data });
});

export const getStatistics = asyncHandler(async (req, res) => {
  const dashboard = await getDashboardStatistics();
  const [alerts, attendance, notifications] = await Promise.all([
    Alert.findAll({ order: [['createdAt', 'DESC']], limit: 20 }),
    Attendance.findAll({ order: [['createdAt', 'DESC']], limit: 40 }),
    Notification.findAll({ order: [['createdAt', 'DESC']], limit: 20 }),
  ]);

  res.json({
    success: true,
    data: {
      ...dashboard,
      alerts,
      attendance,
      notifications,
    },
  });
});
