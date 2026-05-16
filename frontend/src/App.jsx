import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { AlertsPage } from './pages/AlertsPage';
import { BraceletsPage } from './pages/BraceletsPage';
import { ClassesPage } from './pages/ClassesPage';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPage';
import { StudentProfilePage } from './pages/StudentProfilePage';
import { StudentsPage } from './pages/StudentsPage';
import { TeacherAttendancePage } from './pages/TeacherAttendancePage';
import { TeacherGradesPage } from './pages/TeacherGradesPage';
import { TeachersPage } from './pages/TeachersPage';
import { useAuth } from './hooks/useAuth';

const RoleHome = () => {
  const { user } = useAuth();
  return user?.role === 'Teacher' ? <Navigate to="/teacher/attendance" replace /> : <DashboardPage />;
};

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route index element={<RoleHome />} />
        <Route path="students" element={<StudentsPage />} />
        <Route path="students/:id" element={<StudentProfilePage />} />
        <Route path="bracelets" element={<BraceletsPage />} />
        <Route path="teachers" element={<TeachersPage />} />
        <Route path="classes" element={<ClassesPage />} />
        <Route path="attendance" element={<BraceletsPage />} />
        <Route path="alerts" element={<AlertsPage />} />
        <Route path="teacher/attendance" element={<TeacherAttendancePage />} />
        <Route path="teacher/grades" element={<TeacherGradesPage />} />
      </Route>
    </Routes>
  );
}
