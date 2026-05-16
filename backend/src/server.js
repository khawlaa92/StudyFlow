import './config/disableBrokenProxy.js';
import http from 'http';
import { Server } from 'socket.io';
import { createApp } from './app.js';
import { corsOptions } from './config/cors.js';
import { connectDatabase } from './models/index.js';
import { env } from './config/env.js';
import { seedDatabase } from './seeders/seedDatabase.js';
import { registerSocketServer } from './sockets/index.js';
import { startSimulation } from './services/simulationService.js';

const bootstrap = async () => {
  const app = createApp(null);
  const httpServer = http.createServer(app);
  const io = new Server(httpServer, {
    cors: corsOptions,
  });

  app.set('io', io);

  registerSocketServer(io);

  if (env.enableSimulation) {
    startSimulation(io);
  }

  httpServer.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`Port ${env.port} is already in use. Stop the old backend process or set another PORT in backend/.env.`);
      process.exit(1);
    }

    console.error('Backend server error', error);
    process.exit(1);
  });

  httpServer.listen(env.port, () => {
    console.log(`Backend server running on port ${env.port}`);
  });

  connectDatabase()
    .then(() => seedDatabase())
    .then(() => {
      console.log(env.dataMode === 'memory' ? 'Local data store seeded.' : 'Firebase Firestore connected and seeded.');
    })
    .catch((error) => {
      console.error('Firebase Firestore startup failed', error);
    });
};

bootstrap().catch((error) => {
  console.error('Failed to bootstrap server', error);
  process.exit(1);
});
