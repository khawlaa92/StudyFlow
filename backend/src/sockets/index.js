export const registerSocketServer = (io) => {
  io.on('connection', (socket) => {
    socket.emit('system:connected', { message: 'Realtime supervision connected' });

    socket.on('rfid:scan', async (payload) => {
      io.emit('rfid:scanned', {
        braceletId: payload.braceletId,
        timestamp: new Date().toISOString(),
      });
    });

    socket.on('disconnect', () => {});
  });
};
