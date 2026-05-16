import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { classApi, studentApi } from '../api/services';
import { StudentForm } from '../components/students/StudentForm';

export const StudentsPage = () => {
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [filters, setFilters] = useState({ search: '', className: '' });
  const [editingStudent, setEditingStudent] = useState(null);

  const loadData = async () => {
    const [studentResponse, classResponse] = await Promise.all([
      studentApi.getAll(filters),
      classApi.getAll(),
    ]);
    setStudents(studentResponse.data.data);
    setClasses(classResponse.data.data);
  };

  useEffect(() => {
    loadData();
  }, [filters.search, filters.className]);

  const handleSubmit = async (payload) => {
    if (editingStudent?.id) {
      await studentApi.update(editingStudent.id, payload);
      toast.success('Eleve mis a jour');
    } else {
      await studentApi.create(payload);
      toast.success('Eleve ajoute');
    }
    setEditingStudent(null);
    loadData();
  };

  const handleDelete = async (id) => {
    await studentApi.remove(id);
    toast.success('Eleve supprime');
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="panel p-5">
        <div className="mb-4">
          <p className="text-xs uppercase tracking-[0.28em] text-signal">Administration</p>
          <h3 className="mt-2 font-display text-2xl font-semibold">Gerer les eleves</h3>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Associer chaque eleve a sa classe, son bracelet et son statut de presence.
          </p>
        </div>
        <div className="mb-4 flex flex-col gap-3 md:flex-row">
          <input className="input" placeholder="Rechercher eleve, classe ou bracelet" value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
          <select className="input" value={filters.className} onChange={(e) => setFilters({ ...filters, className: e.target.value })}>
            <option value="">Toutes les classes</option>
            {classes.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
        <StudentForm onSubmit={handleSubmit} classes={classes} currentStudent={editingStudent} />
      </div>

      <div className="panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-100 dark:bg-slate-800">
              <tr>
                {['Eleve', 'Classe', 'Bracelet', 'Presence', 'Etat', 'Parent', 'Actions'].map((header) => (
                  <th key={header} className="px-4 py-4 font-semibold">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} className="border-t border-slate-200 dark:border-slate-800">
                  <td className="px-4 py-4">{student.firstName} {student.lastName}</td>
                  <td className="px-4 py-4">{student.className}</td>
                  <td className="px-4 py-4">{student.braceletId}</td>
                  <td className="px-4 py-4">{student.attendanceStatus}</td>
                  <td className="px-4 py-4">{student.status}</td>
                  <td className="px-4 py-4">{student.parentPhone}</td>
                  <td className="px-4 py-4">
                    <div className="flex gap-2">
                      <Link className="button-secondary" to={`/students/${student.id}`}>Profil</Link>
                      <button className="button-secondary" onClick={() => setEditingStudent(student)}>Modifier</button>
                      <button className="button-secondary" onClick={() => handleDelete(student.id)}>Supprimer</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
