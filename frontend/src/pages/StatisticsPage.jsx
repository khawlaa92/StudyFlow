import { useEffect, useState } from 'react';
import { dashboardApi } from '../api/services';
import { BarChartCard } from '../components/charts/BarChartCard';
import { PieChartCard } from '../components/charts/PieChartCard';

export const StatisticsPage = () => {
  const [statistics, setStatistics] = useState(null);

  useEffect(() => {
    dashboardApi.getStatistics().then(({ data }) => setStatistics(data.data));
  }, []);

  if (!statistics) {
    return <div className="panel p-6">Chargement des KPI...</div>;
  }

  const attendanceTotals = statistics.totals;
  const incidentSummary = statistics.alerts.reduce((acc, alert) => {
    acc[alert.type] = (acc[alert.type] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <PieChartCard title="KPI presence eleves" labels={['Present', 'Absent', 'Late']} values={[attendanceTotals.presentStudents, attendanceTotals.absentStudents, attendanceTotals.lateStudents]} />
      <BarChartCard title="Statistiques incidents" labels={Object.keys(incidentSummary)} values={Object.values(incidentSummary)} />
      <div className="panel p-5 xl:col-span-2">
        <h3 className="font-display text-xl font-semibold">Activite temps reel</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="panel-soft p-4">Total enseignants: {attendanceTotals.totalTeachers}</div>
          <div className="panel-soft p-4">Classes RFID: {attendanceTotals.classesWithRfid}</div>
          <div className="panel-soft p-4">Scans aujourd hui: {attendanceTotals.scansToday}</div>
          <div className="panel-soft p-4">Alertes actives: {attendanceTotals.activeAlerts}</div>
        </div>
        <div className="mt-4 grid gap-3">
          {statistics.notifications.map((item) => (
            <div key={item.id} className="panel-soft p-4">
              <p className="font-semibold">{item.title}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{item.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
