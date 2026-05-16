import { hashPassword } from '../services/authService.js';

export const mockClasses = [
  { name: 'Grade 6A', level: 'Grade 6', capacity: 28, roomNumber: 'B-12', supervisor: 'Marie Laurent', rfidTag: 'RFID-6A-01', building: 'Block B' },
  { name: 'Grade 6B', level: 'Grade 6', capacity: 28, roomNumber: 'B-15', supervisor: 'Paul Bernard', rfidTag: 'RFID-6B-01', building: 'Block B' },
  { name: 'Grade 7A', level: 'Grade 7', capacity: 30, roomNumber: 'C-03', supervisor: 'Nina Moreau', rfidTag: 'RFID-7A-01', building: 'Block C' },
  { name: 'Grade 8A', level: 'Grade 8', capacity: 32, roomNumber: 'D-01', supervisor: 'Lina Petit', rfidTag: 'RFID-8A-01', building: 'Block D' },
];

export const mockTeachers = [
  { firstName: 'Marie', lastName: 'Laurent', email: 'marie.laurent@smartschool.com', phone: '0611000001', subject: 'Mathematics', status: 'Active', badgeId: 'T-1001' },
  { firstName: 'Paul', lastName: 'Bernard', email: 'paul.bernard@smartschool.com', phone: '0611000002', subject: 'Physics', status: 'Active', badgeId: 'T-1002' },
  { firstName: 'Nina', lastName: 'Moreau', email: 'nina.moreau@smartschool.com', phone: '0611000003', subject: 'French', status: 'Active', badgeId: 'T-1003' },
  { firstName: 'Lina', lastName: 'Petit', email: 'lina.petit@smartschool.com', phone: '0611000004', subject: 'English', status: 'On Leave', badgeId: 'T-1004' },
];

export const buildUsers = async () => [
  {
    firstName: 'Amina',
    lastName: 'Diallo',
    email: 'admin@smartschool.com',
    password: await hashPassword('Admin123!'),
    role: 'Admin',
  },
  {
    firstName: 'Marie',
    lastName: 'Laurent',
    email: 'teacher@smartschool.com',
    password: await hashPassword('Teacher123!'),
    role: 'Teacher',
  },
];

export const mockStudents = [
  ['Maya', 'Lopez', 'BR-1001', '0611122233', 'Present', 'Safe', 'Connected', 'Main Gate'],
  ['Noah', 'Dupont', 'BR-1002', '0611122234', 'Late', 'In Transit', 'Connected', 'Bus Zone'],
  ['Emma', 'Ndiaye', 'BR-1003', '0611122235', 'Absent', 'Needs Attention', 'Low Battery', 'North Exit'],
  ['Adam', 'Rossi', 'BR-1004', '0611122236', 'Present', 'Safe', 'Connected', 'Science Lab'],
  ['Lina', 'Mensah', 'BR-1005', '0611122237', 'Present', 'Safe', 'Connected', 'Playground'],
  ['Youssef', 'Benali', 'BR-1006', '0611122238', 'Late', 'In Transit', 'Connected', 'Cafeteria'],
  ['Sara', 'Okafor', 'BR-1007', '0611122239', 'Absent', 'Offline', 'Disconnected', 'North Exit'],
  ['Lucas', 'Fernandes', 'BR-1008', '0611122240', 'Present', 'Safe', 'Connected', 'Main Gate'],
  ['Jade', 'Henry', 'BR-1009', '0611122241', 'Present', 'Safe', 'Connected', 'Playground'],
  ['Ali', 'Traore', 'BR-1010', '0611122242', 'Late', 'Needs Attention', 'Low Battery', 'Bus Zone'],
];

export const mockAlerts = [
  ['SOS emergency', 'Critical', 'Open', 'Science Lab'],
  ['Temperature threshold exceeded', 'High', 'Investigating', 'Playground'],
  ['Heart rate threshold exceeded', 'High', 'Open', 'Gym'],
  ['SOS emergency', 'Critical', 'Resolved', 'Bus Zone'],
  ['Temperature threshold exceeded', 'High', 'Open', 'Science Lab'],
];

export const mockReports = [
  {
    title: 'Weekly Attendance Performance',
    type: 'Attendance',
    period: 'Last 7 days',
    summary: 'Attendance remained stable with strong morning check-in compliance and a slight increase in late arrivals on Monday.',
    downloadUrl: '/downloads/attendance-weekly.pdf',
  },
  {
    title: 'Incident Oversight Summary',
    type: 'Alerts',
    period: 'Last 30 days',
    summary: 'Most incidents are related to bracelet battery state and unauthorized exit attempts near the north gate.',
    downloadUrl: '/downloads/incidents-monthly.pdf',
  },
];
