import { db } from '../config/firebase.js';
import { env } from '../config/env.js';

const collectionNames = {
  User: 'users',
  ClassRoom: 'classes',
  Student: 'students',
  Teacher: 'teachers',
  Grade: 'grades',
  Attendance: 'attendance',
  Alert: 'alerts',
  Notification: 'notifications',
  Report: 'reports',
};

const memoryStore = Object.fromEntries(Object.values(collectionNames).map((name) => [name, []]));
const useMemoryStore = () => env.dataMode === 'memory';

const operatorName = (operator) => operator.description || operator.toString().replace(/^Symbol\((.*)\)$/, '$1');

const normalizeValue = (value) => {
  if (value instanceof Date) {
    return value.toISOString();
  }

  if (Array.isArray(value)) {
    return value.map(normalizeValue);
  }

  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, normalizeValue(item)]));
  }

  return value;
};

const toDateValue = (value) => {
  if (value instanceof Date) {
    return value.getTime();
  }

  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? value : parsed;
};

const matchesOperator = (actual, operator, expected) => {
  const name = operatorName(operator);

  if (name === 'like') {
    const pattern = String(expected).replaceAll('%', '').toLowerCase();
    return String(actual || '').toLowerCase().includes(pattern);
  }

  if (name === 'not') {
    return actual !== expected;
  }

  if (name === 'gte') {
    return toDateValue(actual) >= toDateValue(expected);
  }

  return actual === expected;
};

const matchesWhere = (record, where = {}) => {
  const symbols = Object.getOwnPropertySymbols(where);

  for (const symbol of symbols) {
    const name = operatorName(symbol);

    if (name === 'or' && !where[symbol].some((condition) => matchesWhere(record, condition))) {
      return false;
    }
  }

  return Object.entries(where).every(([field, expected]) => {
    if (expected && typeof expected === 'object' && !Array.isArray(expected) && !(expected instanceof Date)) {
      const operators = Object.getOwnPropertySymbols(expected);

      if (operators.length) {
        return operators.every((operator) => matchesOperator(record[field], operator, expected[operator]));
      }
    }

    return record[field] === expected;
  });
};

const applyOrder = (records, order = []) => {
  const normalizedOrder = Array.isArray(order?.[0]) ? order : [order].filter(Boolean);

  return [...records].sort((left, right) => {
    for (const [field, direction = 'ASC'] of normalizedOrder) {
      const sortField = field === 'id' ? 'numericId' : field;
      const leftValue = toDateValue(left[sortField]);
      const rightValue = toDateValue(right[sortField]);

      if (leftValue < rightValue) {
        return direction === 'DESC' ? 1 : -1;
      }

      if (leftValue > rightValue) {
        return direction === 'DESC' ? -1 : 1;
      }
    }

    return 0;
  });
};

class FirestoreRecord {
  constructor(model, data) {
    this.__model = model;
    Object.assign(this, data);
  }

  async update(payload) {
    const updates = {
      ...normalizeValue(payload),
      updatedAt: new Date().toISOString(),
    };

    if (useMemoryStore()) {
      const records = memoryStore[this.__model.collectionName];
      const index = records.findIndex((record) => record.id === String(this.id));

      if (index >= 0) {
        records[index] = { ...records[index], ...updates };
      }
    } else {
      await this.__model.collection.doc(String(this.id)).set(updates, { merge: true });
    }

    Object.assign(this, updates);
    return this;
  }

  async destroy() {
    if (useMemoryStore()) {
      const records = memoryStore[this.__model.collectionName];
      const index = records.findIndex((record) => record.id === String(this.id));

      if (index >= 0) {
        records.splice(index, 1);
      }

      return;
    }

    await this.__model.collection.doc(String(this.id)).delete();
  }

  toJSON() {
    const { __model, ...data } = this;
    return data;
  }
}

class FirestoreModel {
  constructor(name) {
    this.name = name;
    this.collectionName = collectionNames[name];
  }

  get collection() {
    return db().collection(this.collectionName);
  }

  hydrate(data) {
    return new FirestoreRecord(this, data);
  }

  async nextId() {
    if (useMemoryStore()) {
      return memoryStore[this.collectionName].reduce((max, record) => Math.max(max, Number(record.numericId || 0)), 0) + 1;
    }

    const snapshot = await this.collection.orderBy('numericId', 'desc').limit(1).get();
    const currentMax = snapshot.empty ? 0 : Number(snapshot.docs[0].data().numericId || 0);
    return currentMax + 1;
  }

  async create(payload) {
    const now = new Date().toISOString();
    const numericId = await this.nextId();
    const data = normalizeValue({
      ...payload,
      id: String(numericId),
      numericId,
      createdAt: payload.createdAt || now,
      updatedAt: payload.updatedAt || now,
    });

    if (this.name === 'Report' && !data.generatedAt) {
      data.generatedAt = now;
    }

    if (useMemoryStore()) {
      memoryStore[this.collectionName].push(data);
    } else {
      await this.collection.doc(data.id).set(data);
    }

    return this.hydrate(data);
  }

  async bulkCreate(items) {
    const created = [];

    for (const item of items) {
      created.push(await this.create(item));
    }

    return created;
  }

  async findByPk(id, options = {}) {
    if (useMemoryStore()) {
      const data = memoryStore[this.collectionName].find((record) => record.id === String(id));
      return data ? this.attachIncludes(this.hydrate({ ...data }), options.include) : null;
    }

    const doc = await this.collection.doc(String(id)).get();

    if (!doc.exists) {
      return null;
    }

    return this.attachIncludes(this.hydrate({ id: doc.id, ...doc.data() }), options.include);
  }

  async findOne(options = {}) {
    const records = await this.findAll({ ...options, limit: 1 });
    return records[0] || null;
  }

  async findOrCreate(options = {}) {
    const existing = await this.findOne({ where: options.where });

    if (existing) {
      return [existing, false];
    }

    const created = await this.create({ ...(options.defaults || {}), ...(options.where || {}) });
    return [created, true];
  }

  async findAll(options = {}) {
    let records;

    if (useMemoryStore()) {
      records = memoryStore[this.collectionName].map((record) => this.hydrate({ ...record }));
    } else {
      const snapshot = await this.collection.get();
      records = snapshot.docs.map((doc) => this.hydrate({ id: doc.id, ...doc.data() }));
    }

    if (options.where) {
      records = records.filter((record) => matchesWhere(record, options.where));
    }

    if (options.order) {
      records = applyOrder(records, options.order);
    }

    if (options.limit) {
      records = records.slice(0, options.limit);
    }

    return Promise.all(records.map((record) => this.attachIncludes(record, options.include)));
  }

  async count(options = {}) {
    const records = await this.findAll(options);
    return records.length;
  }

  async update(payload, options = {}) {
    const records = await this.findAll(options);
    await Promise.all(records.map((record) => record.update(payload)));
    return [records.length];
  }

  async attachIncludes(record, includes = []) {
    if (!includes?.length) {
      return record;
    }

    for (const include of includes) {
      await attachInclude(record, this.name, include);
    }

    return record;
  }
}

export const User = new FirestoreModel('User');
export const ClassRoom = new FirestoreModel('ClassRoom');
export const Student = new FirestoreModel('Student');
export const Teacher = new FirestoreModel('Teacher');
export const Grade = new FirestoreModel('Grade');
export const Attendance = new FirestoreModel('Attendance');
export const Alert = new FirestoreModel('Alert');
export const Notification = new FirestoreModel('Notification');
export const Report = new FirestoreModel('Report');

const attachInclude = async (record, modelName, include) => {
  const alias = include.as;

  if (modelName === 'Student' && alias === 'classroom') {
    record.classroom = record.classId ? await ClassRoom.findByPk(record.classId) : null;
  }

  if (modelName === 'ClassRoom' && alias === 'students') {
    record.students = await Student.findAll({ where: { classId: record.id }, include: include.include || [] });
  }

  if (modelName === 'ClassRoom' && alias === 'teacher') {
    record.teacher = record.teacherId ? await Teacher.findByPk(record.teacherId) : null;
  }

  if (modelName === 'Teacher' && alias === 'classes') {
    record.classes = await ClassRoom.findAll({ where: { teacherId: record.id } });
  }

  if (modelName === 'Teacher' && alias === 'accounts') {
    record.accounts = await User.findAll({ where: { teacherId: record.id } });
  }

  if (modelName === 'User' && alias === 'teacherProfile') {
    record.teacherProfile = record.teacherId ? await Teacher.findByPk(record.teacherId) : null;
  }

  if (modelName === 'Student' && alias === 'attendanceRecords') {
    record.attendanceRecords = await Attendance.findAll({
      where: { studentId: record.id },
      order: [['createdAt', 'DESC']],
      limit: include.limit,
    });
  }

  if (modelName === 'Attendance' && alias === 'student') {
    record.student = record.studentId ? await Student.findByPk(record.studentId) : null;
  }

  if (modelName === 'Alert' && alias === 'student') {
    record.student = record.studentId ? await Student.findByPk(record.studentId) : null;
  }

  if (modelName === 'Grade' && alias === 'student') {
    record.student = record.studentId ? await Student.findByPk(record.studentId) : null;
  }

  if (modelName === 'Grade' && alias === 'classroom') {
    record.classroom = record.classId ? await ClassRoom.findByPk(record.classId) : null;
  }

  if (modelName === 'Grade' && alias === 'teacher') {
    record.teacher = record.teacherId ? await Teacher.findByPk(record.teacherId) : null;
  }
};

export const connectDatabase = async () => {
  if (useMemoryStore()) {
    console.log('Using local in-memory data store.');
    return;
  }

  await db().listCollections();
};
