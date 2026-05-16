import { Alert, Notification } from '../models/index.js';

export const BRACELET_THRESHOLDS = {
  maxTemperature: 38,
  maxHeartRate: 120,
};

const buildAlertMessage = (student, type, zone, value) => {
  const studentName = `${student.firstName} ${student.lastName}`;

  if (type === 'SOS emergency') {
    return `${studentName} pressed the SOS emergency button from bracelet ${student.braceletId} in ${zone}.`;
  }

  if (type === 'Temperature threshold exceeded') {
    return `${studentName} temperature is ${value}°C, above the ${BRACELET_THRESHOLDS.maxTemperature}°C threshold.`;
  }

  if (type === 'Heart rate threshold exceeded') {
    return `${studentName} heart rate is ${value} bpm, above the ${BRACELET_THRESHOLDS.maxHeartRate} bpm threshold.`;
  }

  return `${studentName} bracelet reported ${type.toLowerCase()} in ${zone}.`;
};

export const createBraceletAlert = async ({ student, type, zone, value, io }) => {
  const alert = await Alert.create({
    studentId: student.id,
    type,
    priority: type === 'SOS emergency' ? 'Critical' : 'High',
    status: 'Open',
    zone,
    message: buildAlertMessage(student, type, zone, value),
  });

  const notification = await Notification.create({
    studentId: student.id,
    title: type,
    message: alert.message,
    level: type === 'SOS emergency' ? 'critical' : 'warning',
  });

  io?.emit('alert:new', { alert, student });
  io?.emit('notification:new', notification);

  return alert;
};

export const evaluateBraceletTelemetry = async ({ student, telemetry, io }) => {
  const zone = telemetry.zone || student.gpsZone || 'Unknown zone';
  const alerts = [];

  if (telemetry.sos === true) {
    alerts.push(await createBraceletAlert({ student, type: 'SOS emergency', zone, io }));
  }

  if (Number(telemetry.temperature) > BRACELET_THRESHOLDS.maxTemperature) {
    alerts.push(
      await createBraceletAlert({
        student,
        type: 'Temperature threshold exceeded',
        zone,
        value: Number(telemetry.temperature),
        io,
      })
    );
  }

  if (Number(telemetry.heartRate) > BRACELET_THRESHOLDS.maxHeartRate) {
    alerts.push(
      await createBraceletAlert({
        student,
        type: 'Heart rate threshold exceeded',
        zone,
        value: Number(telemetry.heartRate),
        io,
      })
    );
  }

  return alerts;
};
