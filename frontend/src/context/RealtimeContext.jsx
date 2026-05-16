import { createContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import toast from 'react-hot-toast';

export const RealtimeContext = createContext(null);

const socket = io('http://localhost:5001', {
  autoConnect: false,
});

export const RealtimeProvider = ({ children }) => {
  const [events, setEvents] = useState({
    alerts: [],
    notifications: [],
    attendanceUpdates: [],
    locations: [],
  });

  useEffect(() => {
    socket.connect();

    socket.on('system:connected', (payload) => toast.success(payload.message));
    socket.on('alert:new', (payload) => {
      setEvents((current) => ({ ...current, alerts: [payload, ...current.alerts].slice(0, 12) }));
      toast.error(payload.alert?.type || payload.type || 'New alert');
    });
    socket.on('notification:new', (payload) => {
      setEvents((current) => ({
        ...current,
        notifications: [payload, ...current.notifications].slice(0, 20),
      }));
    });
    socket.on('attendance:update', (payload) => {
      setEvents((current) => ({
        ...current,
        attendanceUpdates: [payload, ...current.attendanceUpdates].slice(0, 20),
      }));
    });
    socket.on('student:location', (payload) => {
      setEvents((current) => ({
        ...current,
        locations: [payload, ...current.locations].slice(0, 20),
      }));
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return <RealtimeContext.Provider value={{ socket, events }}>{children}</RealtimeContext.Provider>;
};
