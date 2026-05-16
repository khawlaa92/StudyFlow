import { Attendance, Student } from '../models/index.js';
import { createBraceletAlert } from './braceletAlertService.js';

const zones = ['Main Gate', 'Science Lab', 'Playground', 'Cafeteria', 'Bus Zone', 'North Exit'];
const alertTemplates = [
  { type: 'SOS emergency', priority: 'Critical', level: 'critical' },
  { type: 'Temperature threshold exceeded', priority: 'High', level: 'warning', value: 39.2 },
  { type: 'Heart rate threshold exceeded', priority: 'High', level: 'warning', value: 132 },
];

const randomItem = (items) => items[Math.floor(Math.random() * items.length)];

export const startSimulation = (io) => {
  setInterval(async () => {
    try {
      const students = await Student.findAll();

      if (!students.length) {
        return;
      }

      const student = randomItem(students);
      const attendancePool = ['Present', 'Late', 'Absent'];
      const braceletPool = ['Connected', 'Disconnected', 'Low Battery'];

      const nextAttendance = randomItem(attendancePool);
      const nextBracelet = randomItem(braceletPool);
      const nextZone = randomItem(zones);

      await student.update({
        attendanceStatus: nextAttendance,
        braceletStatus: nextBracelet,
        gpsZone: nextZone,
        status:
          nextBracelet === 'Disconnected'
            ? 'Offline'
            : nextAttendance === 'Absent'
              ? 'Needs Attention'
              : 'Safe',
      });

      await Attendance.create({
        studentId: student.id,
        date: new Date().toISOString().split('T')[0],
        checkInTime: new Date(),
        status: nextAttendance,
        source: 'Simulated RFID Scan',
      });

      io.emit('attendance:update', student);

      if (Math.random() > 0.55) {
        const template = randomItem(alertTemplates);
        await createBraceletAlert({
          student,
          type: template.type,
          zone: nextZone,
          value: template.value,
          io,
        });
      }

      io.emit('student:location', {
        id: student.id,
        name: `${student.firstName} ${student.lastName}`,
        gpsZone: nextZone,
        braceletStatus: nextBracelet,
      });
    } catch (error) {
      console.error('Simulation tick failed', error.message);
    }
  }, 12000);
};
