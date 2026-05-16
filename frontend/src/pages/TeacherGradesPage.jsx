import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { teacherWorkspaceApi } from '../api/services';

const initialGrade = {
  classId: '',
  studentId: '',
  subject: '',
  evaluationType: 'Exam',
  score: 0,
  maxScore: 20,
  comment: '',
};

export const TeacherGradesPage = () => {
  const [payload, setPayload] = useState(null);
  const [formData, setFormData] = useState(initialGrade);

  const loadGrades = async () => {
    const { data } = await teacherWorkspaceApi.getGrades();
    setPayload(data.data);
  };

  useEffect(() => {
    loadGrades();
  }, []);

  const selectedClass = payload?.classes.find((item) => item.id === Number(formData.classId));

  if (!payload) {
    return <div className="panel p-6">Chargement notes eleves...</div>;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <form
        className="panel space-y-4 p-5"
        onSubmit={async (event) => {
          event.preventDefault();
          await teacherWorkspaceApi.createGrade({
            ...formData,
            classId: Number(formData.classId),
            studentId: Number(formData.studentId),
            score: Number(formData.score),
            maxScore: Number(formData.maxScore),
          });
          toast.success('Note enregistree');
          setFormData(initialGrade);
          loadGrades();
        }}
      >
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-signal">Enseignant</p>
          <h3 className="mt-2 font-display text-2xl font-semibold">Gerer les notes des eleves</h3>
        </div>
        <select className="input" value={formData.classId} onChange={(e) => setFormData({ ...formData, classId: e.target.value, studentId: '' })}>
          <option value="">Choisir une classe</option>
          {payload.classes.map((classroom) => (
            <option key={classroom.id} value={classroom.id}>
              {classroom.name}
            </option>
          ))}
        </select>
        <select className="input" value={formData.studentId} onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}>
          <option value="">Choisir un eleve</option>
          {(selectedClass?.students || []).map((student) => (
            <option key={student.id} value={student.id}>
              {student.firstName} {student.lastName}
            </option>
          ))}
        </select>
        <input className="input" placeholder="Matiere" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} />
        <select className="input" value={formData.evaluationType} onChange={(e) => setFormData({ ...formData, evaluationType: e.target.value })}>
          <option>Exam</option>
          <option>Quiz</option>
          <option>Homework</option>
          <option>Project</option>
        </select>
        <div className="grid gap-4 md:grid-cols-2">
          <input className="input" type="number" min="0" max={formData.maxScore} placeholder="Note" value={formData.score} onChange={(e) => setFormData({ ...formData, score: e.target.value })} />
          <input className="input" type="number" min="1" placeholder="Bareme" value={formData.maxScore} onChange={(e) => setFormData({ ...formData, maxScore: e.target.value })} />
        </div>
        <input className="input" placeholder="Commentaire" value={formData.comment} onChange={(e) => setFormData({ ...formData, comment: e.target.value })} />
        <button className="button-primary w-full" type="submit">Ajouter note</button>
      </form>

      <div className="panel overflow-hidden">
        <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <h3 className="font-display text-xl font-semibold">Historique des notes</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-100 dark:bg-slate-800">
              <tr>
                {['Eleve', 'Classe', 'Matiere', 'Evaluation', 'Note', 'Commentaire'].map((header) => (
                  <th key={header} className="px-4 py-4 font-semibold">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {payload.grades.map((grade) => (
                <tr key={grade.id} className="border-t border-slate-200 dark:border-slate-800">
                  <td className="px-4 py-4">{grade.student?.firstName} {grade.student?.lastName}</td>
                  <td className="px-4 py-4">{grade.classroom?.name}</td>
                  <td className="px-4 py-4">{grade.subject}</td>
                  <td className="px-4 py-4">{grade.evaluationType}</td>
                  <td className="px-4 py-4">{grade.score}/{grade.maxScore}</td>
                  <td className="px-4 py-4">{grade.comment || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
