import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { alertApi } from '../api/services';
import { useRealtime } from '../hooks/useRealtime';

export const AlertsPage = () => {
  const [alerts, setAlerts] = useState([]);
  const { events } = useRealtime();

  const loadAlerts = async () => {
    const { data } = await alertApi.getAll();
    setAlerts(data.data);
  };

  useEffect(() => {
    loadAlerts();
  }, [events.alerts.length]);

  return (
    <div className="panel p-5">
      <div>
        <p className="text-xs uppercase tracking-[0.28em] text-signal">Securite</p>
        <h3 className="mt-2 font-display text-xl font-semibold">Consulter les alertes</h3>
      </div>
      <div className="mt-4 grid gap-4">
        {alerts.map((alert) => (
          <div key={alert.id} className="panel-soft p-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-semibold">{alert.type}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{alert.message}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.25em] text-slate-400">{alert.zone}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-ember/10 px-3 py-1 text-xs font-semibold text-ember">{alert.priority}</span>
                <select
                  className="input max-w-40"
                  value={alert.status}
                  onChange={async (e) => {
                    await alertApi.update(alert.id, { status: e.target.value });
                    toast.success('Statut alerte mis a jour');
                    loadAlerts();
                  }}
                >
                  <option>Open</option>
                  <option>Investigating</option>
                  <option>Resolved</option>
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
