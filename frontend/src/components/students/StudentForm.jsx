import { useEffect, useState } from 'react';

const initialState = {
  firstName: '',
  lastName: '',
  className: '',
  braceletId: '',
  status: 'Safe',
  parentPhone: '',
  attendanceStatus: 'Present',
  braceletStatus: 'Connected',
  gpsZone: 'Main Gate',
};

export const StudentForm = ({ onSubmit, classes, currentStudent }) => {
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    setFormData(currentStudent ? { ...currentStudent } : initialState);
  }, [currentStudent]);

  return (
    <form
      className="grid gap-4 md:grid-cols-2"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(formData);
      }}
    >
      <input className="input" placeholder="First name" value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} />
      <input className="input" placeholder="Last name" value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} />
      <select className="input" value={formData.className} onChange={(e) => setFormData({ ...formData, className: e.target.value })}>
        <option value="">Select class</option>
        {classes.map((item) => (
          <option key={item.id} value={item.name}>
            {item.name}
          </option>
        ))}
      </select>
      <input className="input" placeholder="Bracelet ID" value={formData.braceletId} onChange={(e) => setFormData({ ...formData, braceletId: e.target.value })} />
      <input className="input" placeholder="Parent phone" value={formData.parentPhone} onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })} />
      <select className="input" value={formData.attendanceStatus} onChange={(e) => setFormData({ ...formData, attendanceStatus: e.target.value })}>
        <option>Present</option>
        <option>Absent</option>
        <option>Late</option>
      </select>
      <button className="button-primary md:col-span-2" type="submit">
        {currentStudent ? 'Update Student' : 'Add Student'}
      </button>
    </form>
  );
};
