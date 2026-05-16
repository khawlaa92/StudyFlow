import { useEffect, useState } from 'react';
import { dashboardApi } from '../api/services';
import { BarChartCard } from '../components/charts/BarChartCard';
import { LineChartCard } from '../components/charts/LineChartCard';
import { PieChartCard } from '../components/charts/PieChartCard';
import { StatCard } from '../components/layout/StatCard';
import { NotificationCenter } from '../components/notifications/NotificationCenter';
import { useRealtime } from '../hooks/useRealtime';

export const DashboardPage = () => {
  const [dashboard, setDashboard] = useState(null);
  const { events } = useRealtime();

  useEffect(() => {
    dashboardApi.getDashboard().then(({ data }) => setDashboard(data.data));
  }, [events.alerts.length, events.attendanceUpdates.length]);

  if (!dashboard) {
    return <div className="panel p-6">Chargement du tableau de bord...</div>;
  }

  const totals = dashboard.totals;
  const attendanceByDay = dashboard.weeklyAttendance.reduce((acc, item) => {
    const key = new Date(item.date).toLocaleDateString('fr-FR', { weekday: 'short' });
    acc[key] = (acc[key] || 0) + (item.status === 'Present' ? 1 : item.status === 'Late' ? 0.5 : 0);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <StatCard title="Total eleves" value={totals.totalStudents} subtitle="Effectif global inscrit" />
        <StatCard title="Eleves presents" value={totals.presentStudents} subtitle="Presence marquee via scan RFID" />
        <StatCard title="Eleves absents" value={totals.absentStudents} subtitle="Absences a traiter" />
        <StatCard title="Enseignants" value={totals.totalTeachers} subtitle="Ressources pedagogiques suivies" />
        <StatCard title="Classes RFID" value={`${totals.classesWithRfid}/${totals.totalClasses}`} subtitle="Classes equipees de lecteurs RFID" />
        <StatCard title="Scans du jour" value={totals.scansToday} subtitle="Passages RFID enregistres aujourd hui" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <LineChartCard title="Courbe de presence" labels={Object.keys(attendanceByDay)} values={Object.values(attendanceByDay)} />
        <PieChartCard title="Repartition presence" labels={['Present', 'Absent', 'Late']} values={[totals.presentStudents, totals.absentStudents, totals.lateStudents]} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <BarChartCard title="Presence par classe" labels={dashboard.classStats.map((item) => item.name)} values={dashboard.classStats.map((item) => item.presentCount)} />
        <NotificationCenter />
      </div>

      <div className="panel p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-signal">KPI administration</p>
            <h3 className="mt-2 font-display text-lg font-semibold">Alertes recentes et supervision</h3>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm md:grid-cols-4">
            <div className="panel-soft px-4 py-3">Bracelets connectes: {totals.connectedBracelets}</div>
            <div className="panel-soft px-4 py-3">Retards: {totals.lateStudents}</div>
            <div className="panel-soft px-4 py-3">Alertes actives: {totals.activeAlerts}</div>
            <div className="panel-soft px-4 py-3">Date: {totals.date}</div>
          </div>
        </div>
        <div className="mt-4 grid gap-3">
          {dashboard.recentAlerts.map((alert) => (
            <div key={alert.id} className="panel-soft flex items-center justify-between p-4">
              <div>
                <p className="font-semibold">{alert.type}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{alert.message}</p>
              </div>
              <span className="rounded-full bg-ember/10 px-3 py-1 text-xs font-semibold text-ember">{alert.priority}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
