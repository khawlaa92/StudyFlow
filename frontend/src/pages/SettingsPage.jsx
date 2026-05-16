import { useRealtime } from '../hooks/useRealtime';

export const SettingsPage = () => {
  const { events } = useRealtime();

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <div className="panel p-5">
        <h3 className="font-display text-xl font-semibold">System Settings</h3>
        <div className="mt-4 space-y-4">
          <div className="panel-soft p-4">
            <p className="font-semibold">IoT Simulation</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Background RFID and bracelet simulation is active every 12 seconds on the backend Socket.IO service.
            </p>
          </div>
          <div className="panel-soft p-4">
            <p className="font-semibold">Security Policy</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              JWT access protects all administration modules. Role-based access restricts class and student mutation to Admin users.
            </p>
          </div>
        </div>
      </div>

      <div className="panel p-5">
        <h3 className="font-display text-xl font-semibold">Realtime Supervision</h3>
        <div className="mt-4 grid gap-3">
          {events.locations.map((item, index) => (
            <div key={`${item.id}-${index}`} className="panel-soft p-4">
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {item.gpsZone} · Bracelet {item.braceletStatus}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
