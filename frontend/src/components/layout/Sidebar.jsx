import {
  AcademicCapIcon,
  BellAlertIcon,
  ClipboardDocumentListIcon,
  HomeModernIcon,
  IdentificationIcon,
  PencilSquareIcon,
  UserCircleIcon,
  UsersIcon,
} from '@heroicons/react/24/outline';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const adminItems = [
  { to: '/', label: 'Tableau de bord', icon: HomeModernIcon },
  { to: '/students', label: 'Gerer eleves', icon: UsersIcon },
  { to: '/bracelets', label: 'Gerer bracelets', icon: IdentificationIcon },
  { to: '/teachers', label: 'Gerer enseignants', icon: UserCircleIcon },
  { to: '/classes', label: 'Gerer classes RFID', icon: AcademicCapIcon },
  { to: '/alerts', label: 'Consulter alertes', icon: BellAlertIcon },
];

const teacherItems = [
  { to: '/teacher/attendance', label: 'Presence eleves', icon: ClipboardDocumentListIcon },
  { to: '/teacher/grades', label: 'Notes eleves', icon: PencilSquareIcon },
];

export const Sidebar = () => {
  const { user } = useAuth();
  const isTeacher = user?.role === 'Teacher';
  const items = isTeacher ? teacherItems : adminItems;

  return (
    <aside className="panel hidden w-72 flex-col p-6 lg:flex">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.35em] text-signal">Smart Campus</p>
        <h1 className="mt-3 font-display text-2xl font-bold">
          {isTeacher ? 'Espace Enseignant' : 'Administration Scolaire'}
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          {isTeacher
            ? 'Consulter la presence des eleves et gerer les notes de votre classe.'
            : 'Gestion eleves, bracelets, enseignants, classes RFID et supervision temps reel.'}
        </p>
      </div>

      <nav className="space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-slate-950 text-white dark:bg-signal dark:text-ink'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`
              }
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};
