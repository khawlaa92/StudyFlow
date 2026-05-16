import { Attendance, ClassRoom, Student } from '../models/index.js';
import { BRACELET_THRESHOLDS, evaluateBraceletTelemetry } from '../services/braceletAlertService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/appError.js';

export const getBracelets = asyncHandler(async (req, res) => {
  const students = await Student.findAll({
    include: [{ model: ClassRoom, as: 'classroom' }],
    order: [['createdAt', 'DESC']],
  });

  res.json({
    success: true,
    data: students.map((student) => ({
      id: student.id,
      studentName: `${student.firstName} ${student.lastName}`,
      braceletId: student.braceletId,
      braceletStatus: student.braceletStatus,
      attendanceStatus: student.attendanceStatus,
      gpsZone: student.gpsZone,
      className: student.className,
      classRfid: student.classroom?.rfidTag || null,
      parentPhone: student.parentPhone,
    })),
  });
});

export const updateBracelet = asyncHandler(async (req, res) => {
  const student = await Student.findByPk(req.params.id);

  if (!student) {
    throw new AppError('Student bracelet not found', 404);
  }

  await student.update(req.body);
  res.json({ success: true, data: student });
});

export const scanBracelet = asyncHandler(async (req, res) => {
  const { braceletId, classRfid } = req.body;

  const student = await Student.findOne({
    where: { braceletId },
    include: [{ model: ClassRoom, as: 'classroom' }],
  });

  if (!student) {
    throw new AppError('Bracelet not found', 404);
  }

  if (classRfid && student.classroom?.rfidTag !== classRfid) {
    throw new AppError('RFID class tag does not match student classroom', 400);
  }

  await student.update({
    attendanceStatus: 'Present',
    braceletStatus: 'Connected',
    status: 'Safe',
    gpsZone: student.classroom?.roomNumber || 'Campus Entrance',
  });

  const record = await Attendance.create({
    studentId: student.id,
    date: new Date().toISOString().split('T')[0],
    checkInTime: new Date(),
    status: 'Present',
    source: classRfid ? `RFID ${classRfid}` : 'RFID Bracelet Scan',
  });

  req.io.emit('attendance:update', student);

  res.json({ success: true, data: { student, record } });
});

export const receiveTelemetry = asyncHandler(async (req, res) => {
  const { braceletId, temperature, heartRate, sos, zone, braceletStatus = 'Connected' } = req.body;

  const student = await Student.findOne({ where: { braceletId } });

  if (!student) {
    throw new AppError('Bracelet not found', 404);
  }

  await student.update({
    braceletStatus,
    gpsZone: zone || student.gpsZone,
    status:
      sos ||
      Number(temperature) > BRACELET_THRESHOLDS.maxTemperature ||
      Number(heartRate) > BRACELET_THRESHOLDS.maxHeartRate
        ? 'Needs Attention'
        : 'Safe',
  });

  const alerts = await evaluateBraceletTelemetry({
    student,
    telemetry: { temperature, heartRate, sos, zone },
    io: req.io,
  });

  req.io.emit('student:location', {
    id: student.id,
    name: `${student.firstName} ${student.lastName}`,
    gpsZone: student.gpsZone,
    braceletStatus: student.braceletStatus,
  });

  res.status(alerts.length ? 201 : 200).json({
    success: true,
    data: {
      student,
      alerts,
      thresholds: BRACELET_THRESHOLDS,
    },
  });
});
