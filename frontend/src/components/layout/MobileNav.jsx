import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const adminItems = [
  ['/', 'Dashboard'],
  ['/students', 'Eleves'],
  ['/bracelets', 'Bracelets'],
  ['/teachers', 'Enseignants'],
  ['/classes', 'Classes RFID'],
  ['/alerts', 'Alertes'],
];

const teacherItems = [
  ['/teacher/attendance', 'Presence'],
  ['/teacher/grades', 'Notes'],
];

export const MobileNav = () => {
  const { user } = useAuth();
  const items = user?.role === 'Teacher' ? teacherItems : adminItems;

  return (
    <div className="panel mb-4 flex gap-2 overflow-x-auto p-3 lg:hidden">
      {items.map(([to, label]) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `whitespace-nowrap rounded-2xl px-4 py-2 text-sm font-medium ${
              isActive
                ? 'bg-slate-950 text-white dark:bg-signal dark:text-ink'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`
          }
        >
          {label}
        </NavLink>
      ))}
    </div>
  );
};
