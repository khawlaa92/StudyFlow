import admin from 'firebase-admin';
import { readFileSync } from 'fs';
import { env } from './env.js';

const parseServiceAccount = () => {
  if (env.firebase.serviceAccountBase64) {
    return JSON.parse(Buffer.from(env.firebase.serviceAccountBase64, 'base64').toString('utf8'));
  }

  if (env.firebase.serviceAccountJson) {
    return JSON.parse(env.firebase.serviceAccountJson);
  }

  if (env.firebase.serviceAccountPath) {
    return JSON.parse(readFileSync(env.firebase.serviceAccountPath, 'utf8'));
  }

  return null;
};

const buildCredential = () => {
  const serviceAccount = parseServiceAccount();

  if (serviceAccount) {
    return admin.credential.cert(serviceAccount);
  }

  if (!process.env.GOOGLE_APPLICATION_CREDENTIALS && !process.env.FIRESTORE_EMULATOR_HOST) {
    throw new Error(
      'Firebase credentials are missing. Set FIREBASE_SERVICE_ACCOUNT_PATH or FIREBASE_SERVICE_ACCOUNT_BASE64 in backend/.env.'
    );
  }

  return admin.credential.applicationDefault();
};

export const initializeFirebase = () => {
  if (admin.apps.length) {
    return admin.app();
  }

  const options = {
    credential: buildCredential(),
  };

  if (env.firebase.projectId) {
    options.projectId = env.firebase.projectId;
  }

  return admin.initializeApp(options);
};

export const db = () => {
  initializeFirebase();
  return admin.firestore();
};
