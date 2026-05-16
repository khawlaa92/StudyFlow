import { useEffect, useState } from 'react';
import { teacherWorkspaceApi } from '../api/services';

export const TeacherAttendancePage = () => {
  const [payload, setPayload] = useState(null);

  useEffect(() => {
    teacherWorkspaceApi.getAttendance().then(({ data }) => setPayload(data.data));
  }, []);

  if (!payload) {
    return <div className="panel p-6">Chargement presence eleves...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="panel p-5">
        <p className="text-xs uppercase tracking-[0.28em] text-signal">Enseignant</p>
        <h3 className="mt-2 font-display text-2xl font-semibold">
          Presence des eleves - {payload.teacher.name}
        </h3>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Matiere: {payload.teacher.subject}
        </p>
      </div>

      {payload.classes.map((classroom) => (
        <div key={classroom.id} className="panel overflow-hidden">
          <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800">
            <h4 className="font-display text-xl font-semibold">{classroom.name}</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Salle {classroom.roomNumber} · {classroom.students.length} eleves
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800">
                <tr>
                  {['Eleve', 'Presence', 'Bracelet', 'Derniere zone'].map((header) => (
                    <th key={header} className="px-4 py-4 font-semibold">{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {classroom.students.map((student) => (
                  <tr key={student.id} className="border-t border-slate-200 dark:border-slate-800">
                    <td className="px-4 py-4">{student.firstName} {student.lastName}</td>
                    <td className="px-4 py-4">{student.attendanceStatus}</td>
                    <td className="px-4 py-4">{student.braceletStatus}</td>
                    <td className="px-4 py-4">{student.gpsZone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
};
