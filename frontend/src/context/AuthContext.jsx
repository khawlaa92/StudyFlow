import { createContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { authApi } from '../api/services';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const login = async (payload) => {
    try {
      const { data } = await authApi.login(payload);
      localStorage.setItem('smartSchoolToken', data.token);
      setUser(data.user);
      toast.success(`Welcome back, ${data.user.firstName}`);
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        'Unable to sign in. Please verify the backend server and your credentials.';
      toast.error(message);
      throw error;
    }
  };

  const register = async (payload) => {
    try {
      const { data } = await authApi.register(payload);
      localStorage.setItem('smartSchoolToken', data.token);
      setUser(data.user);
      toast.success(`Account created for ${data.user.firstName}`);
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        'Unable to create account.';
      toast.error(message);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('smartSchoolToken');
    setUser(null);
    toast.success('Session closed');
  };

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const token = localStorage.getItem('smartSchoolToken');

        if (!token) {
          setLoading(false);
          return;
        }

        const { data } = await authApi.me();
        setUser(data.user);
      } catch (error) {
        localStorage.removeItem('smartSchoolToken');
      } finally {
        setLoading(false);
      }
    };

    bootstrap();
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, isAuthenticated: Boolean(user) }}
    >
      {children}
    </AuthContext.Provider>
  );
};
