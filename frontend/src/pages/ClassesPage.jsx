import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { classApi, teacherApi } from '../api/services';

const initialClass = {
  name: '',
  level: '',
  capacity: 30,
  roomNumber: '',
  supervisor: '',
  rfidTag: '',
  building: '',
  teacherId: '',
};

export const ClassesPage = () => {
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [formData, setFormData] = useState(initialClass);
  const [editing, setEditing] = useState(null);

  const loadClasses = async () => {
    const [{ data: classData }, { data: teacherData }] = await Promise.all([
      classApi.getAll(),
      teacherApi.getAll(),
    ]);
    setClasses(classData.data);
    setTeachers(teacherData.data);
  };

  useEffect(() => {
    loadClasses();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (editing) {
      await classApi.update(editing.id, formData);
      toast.success('Classe mise a jour');
    } else {
      await classApi.create(formData);
      toast.success('Classe ajoutee');
    }
    setEditing(null);
    setFormData(initialClass);
    loadClasses();
  };

  const pickClassForm = (item) => ({
    name: item.name || '',
    level: item.level || '',
    capacity: item.capacity || 30,
    roomNumber: item.roomNumber || '',
    supervisor: item.supervisor || '',
    rfidTag: item.rfidTag || '',
    building: item.building || '',
    teacherId: item.teacherId || '',
  });

  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <form className="panel space-y-4 p-5" onSubmit={handleSubmit}>
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-signal">Administration</p>
          <h3 className="mt-2 font-display text-xl font-semibold">Gerer les classes et leurs RFID</h3>
        </div>
        <input className="input" placeholder="Nom de classe" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
        <input className="input" placeholder="Niveau" value={formData.level} onChange={(e) => setFormData({ ...formData, level: e.target.value })} />
        <input className="input" placeholder="Numero de salle" value={formData.roomNumber} onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })} />
        <input className="input" placeholder="Superviseur" value={formData.supervisor} onChange={(e) => setFormData({ ...formData, supervisor: e.target.value })} />
        <input className="input" placeholder="RFID de la classe" value={formData.rfidTag} onChange={(e) => setFormData({ ...formData, rfidTag: e.target.value })} />
        <input className="input" placeholder="Batiment / bloc" value={formData.building} onChange={(e) => setFormData({ ...formData, building: e.target.value })} />
        <select className="input" value={formData.teacherId || ''} onChange={(e) => setFormData({ ...formData, teacherId: e.target.value ? Number(e.target.value) : '' })}>
          <option value="">Affecter un enseignant</option>
          {teachers.map((teacher) => (
            <option key={teacher.id} value={teacher.id}>
              {teacher.firstName} {teacher.lastName}
            </option>
          ))}
        </select>
        <input className="input" type="number" placeholder="Capacite" value={formData.capacity} onChange={(e) => setFormData({ ...formData, capacity: Number(e.target.value) })} />
        <button className="button-primary w-full" type="submit">{editing ? 'Mettre a jour classe' : 'Ajouter classe'}</button>
      </form>

      <div className="panel p-5">
        <h3 className="font-display text-xl font-semibold">Classes equipees RFID</h3>
        <div className="mt-4 grid gap-4">
          {classes.map((item) => (
            <div key={item.id} className="panel-soft p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.level} · Salle {item.roomNumber} · {item.building}</p>
                  <p className="mt-2 text-sm">RFID: {item.rfidTag} · {item.students.length} eleves affectes</p>
                  <p className="mt-1 text-sm">Enseignant: {item.teacher ? `${item.teacher.firstName} ${item.teacher.lastName}` : item.supervisor}</p>
                </div>
                <div className="flex gap-2">
                  <button className="button-secondary" onClick={() => { setEditing(item); setFormData(pickClassForm(item)); }}>Modifier</button>
                  <button className="button-secondary" onClick={async () => { await classApi.remove(item.id); toast.success('Classe supprimee'); loadClasses(); }}>Supprimer</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
