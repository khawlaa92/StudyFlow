import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { attendanceApi, braceletApi, classApi } from '../api/services';
import { useRealtime } from '../hooks/useRealtime';

export const BraceletsPage = () => {
  const [bracelets, setBracelets] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [classes, setClasses] = useState([]);
  const [scanData, setScanData] = useState({ braceletId: 'BR-1001', classRfid: 'RFID-6A-01' });
  const { events } = useRealtime();

  const loadData = async () => {
    const [braceletResponse, attendanceResponse, classResponse] = await Promise.all([
      braceletApi.getAll(),
      attendanceApi.getAll(),
      classApi.getAll(),
    ]);
    setBracelets(braceletResponse.data.data);
    setAttendance(attendanceResponse.data.data);
    setClasses(classResponse.data.data);
  };

  useEffect(() => {
    loadData();
  }, [events.attendanceUpdates.length, events.locations.length]);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="panel p-5">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-signal">RFID</p>
            <h3 className="mt-2 font-display text-2xl font-semibold">Gerer bracelets et scanner presence</h3>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-[1fr_1fr_auto]">
            <input className="input" placeholder="Bracelet ID" value={scanData.braceletId} onChange={(e) => setScanData({ ...scanData, braceletId: e.target.value })} />
            <select className="input" value={scanData.classRfid} onChange={(e) => setScanData({ ...scanData, classRfid: e.target.value })}>
              {classes.map((item) => (
                <option key={item.id} value={item.rfidTag}>
                  {item.name} · {item.rfidTag}
                </option>
              ))}
            </select>
            <button
              className="button-primary"
              onClick={async () => {
                await braceletApi.scan(scanData);
                toast.success('Presence marquee par scan RFID');
                loadData();
              }}
            >
              Scanner RFID
            </button>
          </div>
        </div>

        <div className="panel p-5">
          <h3 className="font-display text-2xl font-semibold">Etat du parc bracelets</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="panel-soft p-4">
              <p className="text-sm text-slate-500 dark:text-slate-400">Connectes</p>
              <p className="mt-2 font-display text-3xl font-bold">{bracelets.filter((item) => item.braceletStatus === 'Connected').length}</p>
            </div>
            <div className="panel-soft p-4">
              <p className="text-sm text-slate-500 dark:text-slate-400">Faible batterie</p>
              <p className="mt-2 font-display text-3xl font-bold">{bracelets.filter((item) => item.braceletStatus === 'Low Battery').length}</p>
            </div>
            <div className="panel-soft p-4">
              <p className="text-sm text-slate-500 dark:text-slate-400">Deconnectes</p>
              <p className="mt-2 font-display text-3xl font-bold">{bracelets.filter((item) => item.braceletStatus === 'Disconnected').length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="panel overflow-hidden">
          <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800">
            <h3 className="font-display text-xl font-semibold">Association eleve / bracelet / classe RFID</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800">
                <tr>
                  {['Eleve', 'Bracelet', 'Classe', 'RFID classe', 'Etat', 'Presence'].map((header) => (
                    <th key={header} className="px-4 py-4 font-semibold">{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bracelets.map((item) => (
                  <tr key={item.id} className="border-t border-slate-200 dark:border-slate-800">
                    <td className="px-4 py-4">{item.studentName}</td>
                    <td className="px-4 py-4">{item.braceletId}</td>
                    <td className="px-4 py-4">{item.className}</td>
                    <td className="px-4 py-4">{item.classRfid || '-'}</td>
                    <td className="px-4 py-4">{item.braceletStatus}</td>
                    <td className="px-4 py-4">{item.attendanceStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel overflow-hidden">
          <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800">
            <h3 className="font-display text-xl font-semibold">Historique des scans</h3>
          </div>
          <div className="max-h-[32rem] overflow-auto">
            {attendance.map((record) => (
              <div key={record.id} className="border-b border-slate-200 px-5 py-4 text-sm dark:border-slate-800">
                <p className="font-semibold">{record.student?.firstName} {record.student?.lastName}</p>
                <p className="mt-1 text-slate-500 dark:text-slate-400">
                  {new Date(record.date).toLocaleDateString()} · {record.checkInTime ? new Date(record.checkInTime).toLocaleTimeString() : '-'}
                </p>
                <p className="mt-1">{record.source} · {record.status}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
