import { Report } from '../models/index.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getReports = asyncHandler(async (req, res) => {
  const reports = await Report.findAll({ order: [['generatedAt', 'DESC']] });
  res.json({ success: true, data: reports });
});
