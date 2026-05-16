import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { studentApi } from '../api/services';

export const StudentProfilePage = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    studentApi.getById(id).then(({ data }) => setStudent(data.data));
  }, [id]);

  if (!student) {
    return <div className="panel p-6">Chargement fiche eleve...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="panel p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-signal">Fiche eleve</p>
            <h2 className="mt-3 font-display text-3xl font-bold">
              {student.firstName} {student.lastName}
            </h2>
            <p className="mt-2 text-slate-500 dark:text-slate-400">
              {student.className} · Bracelet {student.braceletId}
            </p>
          </div>
          <Link className="button-secondary" to="/students">
            Retour aux eleves
          </Link>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="panel p-5">
          <h3 className="font-display text-xl font-semibold">Identite et famille</h3>
          <div className="mt-4 space-y-3 text-sm">
            <p><span className="font-semibold">Telephone parent:</span> {student.parentPhone}</p>
            <p><span className="font-semibold">Presence:</span> {student.attendanceStatus}</p>
            <p><span className="font-semibold">Etat campus:</span> {student.status}</p>
          </div>
        </div>
        <div className="panel p-5">
          <h3 className="font-display text-xl font-semibold">Bracelet et telemetrie</h3>
          <div className="mt-4 space-y-3 text-sm">
            <p><span className="font-semibold">Etat bracelet:</span> {student.braceletStatus}</p>
            <p><span className="font-semibold">Zone actuelle:</span> {student.gpsZone}</p>
            <p><span className="font-semibold">Classe affectee:</span> {student.classroom?.name || 'Non assignee'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
