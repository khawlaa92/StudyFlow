import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { attendanceApi } from '../api/services';
import { useRealtime } from '../hooks/useRealtime';

export const AttendancePage = () => {
  const [records, setRecords] = useState([]);
  const [braceletId, setBraceletId] = useState('BR-1001');
  const { events } = useRealtime();

  const loadRecords = async () => {
    const { data } = await attendanceApi.getAll();
    setRecords(data.data);
  };

  useEffect(() => {
    loadRecords();
  }, [events.attendanceUpdates.length]);

  return (
    <div className="space-y-6">
      <div className="panel p-5">
        <div className="flex flex-col gap-4 md:flex-row">
          <input className="input" value={braceletId} onChange={(e) => setBraceletId(e.target.value)} />
          <button
            className="button-primary"
            onClick={async () => {
              await attendanceApi.simulateScan({ braceletId });
              toast.success('RFID scan simulated');
              loadRecords();
            }}
          >
            Simulate RFID Scan
          </button>
        </div>
      </div>

      <div className="panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-100 dark:bg-slate-800">
              <tr>
                {['Student', 'Date', 'Check-in', 'Status', 'Source'].map((header) => (
                  <th key={header} className="px-4 py-4 font-semibold">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <tr key={record.id} className="border-t border-slate-200 dark:border-slate-800">
                  <td className="px-4 py-4">{record.student?.firstName} {record.student?.lastName}</td>
                  <td className="px-4 py-4">{new Date(record.date).toLocaleDateString()}</td>
                  <td className="px-4 py-4">{record.checkInTime ? new Date(record.checkInTime).toLocaleTimeString() : '-'}</td>
                  <td className="px-4 py-4">{record.status}</td>
                  <td className="px-4 py-4">{record.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
