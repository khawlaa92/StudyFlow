import client from './client';

export const authApi = {
  login: (payload) => client.post('/auth/login', payload),
  register: (payload) => client.post('/auth/register', payload),
  me: () => client.get('/auth/me'),
};

export const dashboardApi = {
  getDashboard: () => client.get('/statistics/dashboard'),
  getStatistics: () => client.get('/statistics'),
};

export const studentApi = {
  getAll: (params) => client.get('/students', { params }),
  getById: (id) => client.get(`/students/${id}`),
  create: (payload) => client.post('/students', payload),
  update: (id, payload) => client.put(`/students/${id}`, payload),
  remove: (id) => client.delete(`/students/${id}`),
};

export const classApi = {
  getAll: () => client.get('/classes'),
  create: (payload) => client.post('/classes', payload),
  update: (id, payload) => client.put(`/classes/${id}`, payload),
  remove: (id) => client.delete(`/classes/${id}`),
};

export const teacherApi = {
  getAll: () => client.get('/teachers'),
  create: (payload) => client.post('/teachers', payload),
  update: (id, payload) => client.put(`/teachers/${id}`, payload),
  remove: (id) => client.delete(`/teachers/${id}`),
};

export const braceletApi = {
  getAll: () => client.get('/bracelets'),
  update: (id, payload) => client.put(`/bracelets/${id}`, payload),
  scan: (payload) => client.post('/bracelets/scan', payload),
};

export const attendanceApi = {
  getAll: () => client.get('/attendance'),
  simulateScan: (payload) => client.post('/attendance/simulate-scan', payload),
};

export const alertApi = {
  getAll: () => client.get('/alerts'),
  create: (payload) => client.post('/alerts', payload),
  update: (id, payload) => client.put(`/alerts/${id}`, payload),
};

export const teacherWorkspaceApi = {
  getAttendance: () => client.get('/teacher-workspace/attendance'),
  getGrades: () => client.get('/teacher-workspace/grades'),
  createGrade: (payload) => client.post('/teacher-workspace/grades', payload),
  updateGrade: (id, payload) => client.put(`/teacher-workspace/grades/${id}`, payload),
};
