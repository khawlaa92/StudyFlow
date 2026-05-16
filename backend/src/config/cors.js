import { env } from './env.js';

const localhostPattern = /^https?:\/\/(localhost|127\.0\.0\.1):\d+$/i;

export const isAllowedOrigin = (origin) => {
  if (!origin) {
    return true;
  }

  if (env.allowedDevOrigins.includes(origin)) {
    return true;
  }

  return localhostPattern.test(origin);
};

export const corsOptions = {
  origin(origin, callback) {
    if (isAllowedOrigin(origin)) {
      callback(null, true);
      return;
    }

    callback(new Error(`CORS blocked for origin ${origin}`));
  },
  credentials: true,
};
