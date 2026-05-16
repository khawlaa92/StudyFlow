# Smart School IoT Dashboard

Full-stack school administration dashboard with realtime IoT simulation for RFID attendance, student tracking, alerts, and analytics.

## Stack

- Frontend: React, Vite, Tailwind CSS, React Router, Axios, Chart.js, Socket.IO client, Framer Motion
- Backend: Node.js, Express, Firebase Firestore, Socket.IO, JWT

## Structure

- `frontend/`
- `backend/`

## Demo Credentials

- Admin: `admin@smartschool.com` / `Admin123!`
- Supervisor: `supervisor@smartschool.com` / `Supervisor123!`

## Run

1. Copy `backend/.env.example` to `backend/.env`
2. Create a Firebase service account key and set either `FIREBASE_SERVICE_ACCOUNT_PATH` or `FIREBASE_SERVICE_ACCOUNT_BASE64`
3. Install dependencies in `backend/` and `frontend/`
4. Run backend with `npm run dev`
5. Run frontend with `npm run dev`

Development default:

- The backend uses Firebase Firestore for application data.
- The backend listens on `http://localhost:5001` to avoid common port conflicts.
- Firestore collections are seeded automatically on first launch.

## Notes

- The backend seeds mock data automatically on first launch.
- Realtime events are simulated every 12 seconds.
- Reports currently expose mock download URLs and can be connected to real file generation later.
