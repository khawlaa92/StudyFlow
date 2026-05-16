import { Outlet } from 'react-router-dom';
import { MobileNav } from './MobileNav';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export const AppShell = () => (
  <div className="min-h-screen p-4 md:p-6">
    <div className="mx-auto flex max-w-7xl gap-6">
      <Sidebar />
      <main className="min-w-0 flex-1">
        <Topbar />
        <MobileNav />
        <Outlet />
      </main>
    </div>
  </div>
);
