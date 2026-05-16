import { useRealtime } from '../../hooks/useRealtime';

export const NotificationCenter = () => {
  const { events } = useRealtime();

  return (
    <div className="panel p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold">Notification Center</h3>
        <span className="rounded-full bg-signal/10 px-3 py-1 text-xs font-semibold text-signal">
          {events.notifications.length} new
        </span>
      </div>

      <div className="space-y-3">
        {events.notifications.length ? (
          events.notifications.map((notification) => (
            <div key={notification.id ?? notification.createdAt} className="panel-soft p-4">
              <p className="font-semibold">{notification.title}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{notification.message}</p>
            </div>
          ))
        ) : (
          <p className="text-sm text-slate-500 dark:text-slate-400">Realtime notifications will appear here.</p>
        )}
      </div>
    </div>
  );
};
