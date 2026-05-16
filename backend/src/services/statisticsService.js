import { Alert, Attendance, ClassRoom, Student, Teacher } from '../models/index.js';
import { Op } from '../utils/queryOperators.js';

export const getDashboardStatistics = async () => {
  const today = new Date().toISOString().split('T')[0];
  const [
    totalStudents,
    presentStudents,
    absentStudents,
    lateStudents,
    activeAlerts,
    connectedBracelets,
    totalTeachers,
    totalClasses,
    classesWithRfid,
    scansToday,
  ] =
    await Promise.all([
      Student.count(),
      Student.count({ where: { attendanceStatus: 'Present' } }),
      Student.count({ where: { attendanceStatus: 'Absent' } }),
      Student.count({ where: { attendanceStatus: 'Late' } }),
      Alert.count({ where: { status: { [Op.not]: 'Resolved' } } }),
      Student.count({ where: { braceletStatus: 'Connected' } }),
      Teacher.count(),
      ClassRoom.count(),
      ClassRoom.count({ where: { rfidTag: { [Op.not]: null } } }),
      Attendance.count({ where: { date: today } }),
    ]);

  const weeklyAttendance = await Attendance.findAll({
    attributes: ['date', 'status'],
    where: {
      date: {
        [Op.gte]: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
      },
    },
    order: [['date', 'ASC']],
  });

  const alerts = await Alert.findAll({
    limit: 6,
    order: [['createdAt', 'DESC']],
    include: [{ model: Student, as: 'student' }],
  });

  const classStats = await ClassRoom.findAll({
    include: [{ model: Student, as: 'students' }],
    order: [['name', 'ASC']],
  });

  return {
    totals: {
      totalStudents,
      presentStudents,
      absentStudents,
      lateStudents,
      activeAlerts,
      connectedBracelets,
      totalTeachers,
      totalClasses,
      classesWithRfid,
      scansToday,
      date: today,
    },
    weeklyAttendance,
    recentAlerts: alerts,
    classStats: classStats.map((classroom) => ({
      id: classroom.id,
      name: classroom.name,
      studentCount: classroom.students.length,
      presentCount: classroom.students.filter((student) => student.attendanceStatus === 'Present').length,
    })),
  };
};
