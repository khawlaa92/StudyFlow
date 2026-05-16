import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center text-lg">Loading dashboard...</div>;
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};
