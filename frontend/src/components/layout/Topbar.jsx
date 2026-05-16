import { MoonIcon, SunIcon, ArrowRightStartOnRectangleIcon } from '@heroicons/react/24/outline';
import { useTheme } from '../../hooks/useTheme';
import { useAuth } from '../../hooks/useAuth';

export const Topbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const isTeacher = user?.role === 'Teacher';

  return (
    <header className="panel mb-6 flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.32em] text-signal">
          {isTeacher ? 'Teacher Workspace' : 'Realtime Monitoring'}
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold">
          {isTeacher ? 'Teacher Attendance & Grades' : 'School Administration Dashboard'}
        </h2>
      </div>

      <div className="flex items-center gap-3">
        <button className="button-secondary" onClick={toggleTheme}>
          {theme === 'dark' ? <SunIcon className="mr-2 h-5 w-5" /> : <MoonIcon className="mr-2 h-5 w-5" />}
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </button>
        <div className="rounded-2xl bg-slate-950 px-4 py-3 text-sm text-white dark:bg-slate-800">
          {user?.firstName} {user?.lastName} · {user?.role}
        </div>
        <button className="button-secondary" onClick={logout}>
          <ArrowRightStartOnRectangleIcon className="mr-2 h-5 w-5" />
          Logout
        </button>
      </div>
    </header>
  );
};
