import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { teacherApi } from '../api/services';

const initialTeacher = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  subject: '',
  status: 'Active',
  badgeId: '',
};

export const TeachersPage = () => {
  const [teachers, setTeachers] = useState([]);
  const [formData, setFormData] = useState(initialTeacher);
  const [editing, setEditing] = useState(null);

  const loadTeachers = async () => {
    const { data } = await teacherApi.getAll();
    setTeachers(data.data);
  };

  useEffect(() => {
    loadTeachers();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (editing) {
      await teacherApi.update(editing.id, formData);
      toast.success('Enseignant mis a jour');
    } else {
      await teacherApi.create(formData);
      toast.success('Enseignant ajoute');
    }
    setEditing(null);
    setFormData(initialTeacher);
    loadTeachers();
  };

  const pickTeacherForm = (teacher) => ({
    firstName: teacher.firstName || '',
    lastName: teacher.lastName || '',
    email: teacher.email || '',
    phone: teacher.phone || '',
    subject: teacher.subject || '',
    status: teacher.status || 'Active',
    badgeId: teacher.badgeId || '',
  });

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <form className="panel space-y-4 p-5" onSubmit={handleSubmit}>
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-signal">Administration</p>
          <h3 className="mt-2 font-display text-2xl font-semibold">Gerer les enseignants</h3>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <input className="input" placeholder="Prenom" value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} />
          <input className="input" placeholder="Nom" value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} />
          <input className="input" placeholder="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
          <input className="input" placeholder="Telephone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
          <input className="input" placeholder="Matiere" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} />
          <input className="input" placeholder="Badge ID" value={formData.badgeId} onChange={(e) => setFormData({ ...formData, badgeId: e.target.value })} />
          <select className="input md:col-span-2" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
            <option>Active</option>
            <option>Offline</option>
            <option>On Leave</option>
          </select>
        </div>
        <button className="button-primary w-full" type="submit">
          {editing ? 'Mettre a jour enseignant' : 'Ajouter enseignant'}
        </button>
      </form>

      <div className="panel p-5">
        <h3 className="font-display text-2xl font-semibold">Liste des enseignants</h3>
        <div className="mt-4 grid gap-4">
          {teachers.map((teacher) => (
            <div key={teacher.id} className="panel-soft p-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-semibold">{teacher.firstName} {teacher.lastName}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{teacher.subject} · {teacher.email}</p>
                  <p className="mt-2 text-sm">Badge {teacher.badgeId} · {teacher.classes?.length || 0} classes affectees</p>
                </div>
                <div className="flex gap-2">
                  <button className="button-secondary" onClick={() => { setEditing(teacher); setFormData(pickTeacherForm(teacher)); }}>Modifier</button>
                  <button className="button-secondary" onClick={async () => { await teacherApi.remove(teacher.id); toast.success('Enseignant supprime'); loadTeachers(); }}>Supprimer</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
