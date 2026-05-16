import { Attendance, Student } from '../models/index.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getAttendance = asyncHandler(async (req, res) => {
  const records = await Attendance.findAll({
    include: [{ model: Student, as: 'student' }],
    order: [['date', 'DESC'], ['createdAt', 'DESC']],
  });

  res.json({ success: true, data: records });
});

export const simulateRfidScan = asyncHandler(async (req, res) => {
  const { braceletId } = req.body;
  const student = await Student.findOne({ where: { braceletId } });

  if (!student) {
    return res.status(404).json({ success: false, message: 'Bracelet not found' });
  }

  await student.update({ attendanceStatus: 'Present', status: 'Safe', braceletStatus: 'Connected' });

  const record = await Attendance.create({
    studentId: student.id,
    date: new Date().toISOString().split('T')[0],
    checkInTime: new Date(),
    status: 'Present',
    source: 'Manual RFID Simulation',
  });

  req.io.emit('attendance:update', student);

  res.json({ success: true, data: { student, record } });
});
