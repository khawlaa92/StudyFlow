import { Alert, Attendance, ClassRoom, Grade, Report, Student, Teacher, User } from '../models/index.js';
import { buildUsers, mockAlerts, mockClasses, mockReports, mockStudents, mockTeachers } from './mockData.js';

export const seedDatabase = async () => {
  for (const teacherData of mockTeachers) {
    const existingTeacher = await Teacher.findOne({ where: { email: teacherData.email } });

    if (existingTeacher) {
      await existingTeacher.update(teacherData);
    } else {
      await Teacher.create(teacherData);
    }
  }

  const teachers = await Teacher.findAll({ order: [['id', 'ASC']] });

  for (const classData of mockClasses) {
    const matchingTeacher = teachers.find(
      (teacher) => `${teacher.firstName} ${teacher.lastName}` === classData.supervisor
    );
    const [classroom, created] = await ClassRoom.findOrCreate({
      where: { name: classData.name },
      defaults: {
        ...classData,
        teacherId: matchingTeacher?.id || null,
      },
    });

    if (!created) {
      await classroom.update({
        ...classData,
        teacherId: matchingTeacher?.id || null,
      });
    }
  }

  const classes = await ClassRoom.findAll({ order: [['id', 'ASC']] });
  const classMap = Object.fromEntries(classes.map((item) => [item.name, item.id]));

  for (const userData of await buildUsers()) {
    const existingUser = await User.findOne({ where: { email: userData.email } });
    const linkedTeacher =
      userData.role === 'Teacher'
        ? teachers.find((teacher) => teacher.email === 'marie.laurent@smartschool.com') ||
          teachers.find((teacher) => teacher.firstName === 'Marie' && teacher.lastName === 'Laurent')
        : null;
    const hydratedUser = {
      ...userData,
      teacherId: linkedTeacher?.id || null,
    };

    if (existingUser) {
      await existingUser.update(hydratedUser);
    } else {
      await User.create(hydratedUser);
    }
  }

  let studentRecords = await Student.findAll({ order: [['id', 'ASC']] });

  if (!studentRecords.length) {
    studentRecords = await Student.bulkCreate(
      mockStudents.map((student, index) => ({
        firstName: student[0],
        lastName: student[1],
        braceletId: student[2],
        parentPhone: student[3],
        attendanceStatus: student[4],
        status: student[5],
        braceletStatus: student[6],
        gpsZone: student[7],
        className: classes[index % classes.length].name,
        classId: classMap[classes[index % classes.length].name],
      }))
    );
  }

  for (const student of studentRecords) {
    const mappedClassId = classMap[student.className] || null;

    if (student.classId !== mappedClassId) {
      await student.update({ classId: mappedClassId });
    }
  }

  studentRecords = await Student.findAll({ order: [['id', 'ASC']] });

  const attendanceCount = await Attendance.count();
  if (!attendanceCount) {
    await Attendance.bulkCreate(
      studentRecords.flatMap((student, index) =>
        Array.from({ length: 7 }, (_, dayOffset) => ({
          studentId: student.id,
          date: new Date(Date.now() - dayOffset * 24 * 60 * 60 * 1000),
          checkInTime: new Date(Date.now() - dayOffset * 24 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000),
          status: ['Present', 'Late', 'Absent'][(index + dayOffset) % 3],
          source: 'RFID Main Entry',
        }))
      )
    );
  }

  const alertCount = await Alert.count();
  if (!alertCount) {
    await Alert.bulkCreate(
      mockAlerts.map((alert, index) => ({
        studentId: studentRecords[index % studentRecords.length].id,
        type: alert[0],
        priority: alert[1],
        status: alert[2],
        zone: alert[3],
        message: `${studentRecords[index % studentRecords.length].firstName} ${studentRecords[index % studentRecords.length].lastName} flagged for ${alert[0].toLowerCase()}.`,
      }))
    );
  }

  const reportCount = await Report.count();
  if (!reportCount) {
    await Report.bulkCreate(mockReports);
  }

  const gradeCount = await Grade.count();
  if (!gradeCount) {
    const teacher = teachers[0];
    const gradeClass = classes.find((item) => item.teacherId === teacher?.id) || classes[0];
    const classStudents = studentRecords.filter((student) => student.classId === gradeClass?.id).slice(0, 4);

    if (teacher && gradeClass && classStudents.length) {
      await Grade.bulkCreate(
        classStudents.map((student, index) => ({
          teacherId: teacher.id,
          studentId: student.id,
          classId: gradeClass.id,
          subject: teacher.subject,
          evaluationType: ['Quiz', 'Homework', 'Exam', 'Project'][index % 4],
          score: [16, 13.5, 18, 14][index % 4],
          maxScore: 20,
          comment: 'Initial seeded grade for teacher workspace',
        }))
      );
    }
  }
};
