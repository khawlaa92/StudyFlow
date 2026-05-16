import cors from 'cors';
import express from 'express';
import authRoutes from './routes/authRoutes.js';
import braceletRoutes from './routes/braceletRoutes.js';
import studentRoutes from './routes/studentRoutes.js';
import classRoutes from './routes/classRoutes.js';
import teacherRoutes from './routes/teacherRoutes.js';
import teacherWorkspaceRoutes from './routes/teacherWorkspaceRoutes.js';
import attendanceRoutes from './routes/attendanceRoutes.js';
import alertRoutes from './routes/alertRoutes.js';
import reportRoutes from './routes/reportRoutes.js';
import statisticsRoutes from './routes/statisticsRoutes.js';
import { corsOptions } from './config/cors.js';
import { errorMiddleware } from './middleware/errorMiddleware.js';

export const createApp = (io) => {
  const app = express();

  app.use(cors(corsOptions));
  app.use(express.json());

  app.use((req, res, next) => {
    req.io = io || req.app.get('io');
    next();
  });

  app.get('/api/health', (req, res) => {
    res.json({ success: true, message: 'Smart School IoT API is running' });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/bracelets', braceletRoutes);
  app.use('/api/students', studentRoutes);
  app.use('/api/teachers', teacherRoutes);
  app.use('/api/teacher-workspace', teacherWorkspaceRoutes);
  app.use('/api/classes', classRoutes);
  app.use('/api/attendance', attendanceRoutes);
  app.use('/api/alerts', alertRoutes);
  app.use('/api/statistics', statisticsRoutes);
  app.use('/api/reports', reportRoutes);

  app.use(errorMiddleware);

  return app;
};
