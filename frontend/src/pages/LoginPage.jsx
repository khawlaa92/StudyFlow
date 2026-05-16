import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheckIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../hooks/useAuth';

const loginState = { email: 'admin@smartschool.com', password: 'Admin123!' };
const registerState = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  role: 'Teacher',
  subject: '',
  phone: '',
  badgeId: '',
};

export const LoginPage = () => {
  const { isAuthenticated, login, register } = useAuth();
  const [mode, setMode] = useState('login');
  const [loginData, setLoginData] = useState(loginState);
  const [registerData, setRegisterData] = useState(registerState);
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const isTeacherSignup = registerData.role === 'Teacher';

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="panel grid max-w-6xl overflow-hidden lg:grid-cols-[1.05fr_0.95fr]">
        <div className="bg-slate-950 p-10 text-white dark:bg-slate-900">
          <div className="inline-flex rounded-2xl bg-white/10 p-4">
            <ShieldCheckIcon className="h-8 w-8 text-signal" />
          </div>
          <h1 className="mt-8 font-display text-4xl font-bold">Smart School IoT Dashboard</h1>
          <p className="mt-4 max-w-md text-slate-300">
            Monitor attendance, student movement, incidents, connected bracelets, and classroom performance from a single command center.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {['RFID attendance', 'Live alerts', 'Teacher grading', 'Student tracking'].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="p-10">
          <div className="mb-6 flex rounded-2xl bg-slate-100 p-1 dark:bg-slate-800">
            <button
              className={`flex-1 rounded-2xl px-4 py-3 text-sm font-semibold ${mode === 'login' ? 'bg-white text-slate-950 dark:bg-slate-950 dark:text-white' : 'text-slate-500 dark:text-slate-300'}`}
              onClick={() => setMode('login')}
              type="button"
            >
              Sign in
            </button>
            <button
              className={`flex-1 rounded-2xl px-4 py-3 text-sm font-semibold ${mode === 'register' ? 'bg-white text-slate-950 dark:bg-slate-950 dark:text-white' : 'text-slate-500 dark:text-slate-300'}`}
              onClick={() => setMode('register')}
              type="button"
            >
              Create account
            </button>
          </div>

          {mode === 'login' ? (
            <form
              onSubmit={async (event) => {
                event.preventDefault();
                setSubmitting(true);
                try {
                  await login(loginData);
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              <p className="text-sm uppercase tracking-[0.32em] text-signal">Secure Access</p>
              <h2 className="mt-3 font-display text-3xl font-bold">Sign in</h2>
              <div className="mt-8 space-y-4">
                <input className="input" type="email" value={loginData.email} onChange={(e) => setLoginData({ ...loginData, email: e.target.value })} />
                <input className="input" type="password" value={loginData.password} onChange={(e) => setLoginData({ ...loginData, password: e.target.value })} />
                <button className="button-primary w-full" type="submit" disabled={submitting}>
                  {submitting ? 'Signing in...' : 'Login'}
                </button>
              </div>
              <div className="mt-6 rounded-2xl bg-slate-100 p-4 text-sm dark:bg-slate-800">
                Demo accounts:
                <div className="mt-2">Admin: admin@smartschool.com / Admin123!</div>
                <div>Teacher: teacher@smartschool.com / Teacher123!</div>
              </div>
            </form>
          ) : (
            <form
              onSubmit={async (event) => {
                event.preventDefault();
                setSubmitting(true);
                try {
                  await register(registerData);
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              <p className="text-sm uppercase tracking-[0.32em] text-signal">New Account</p>
              <h2 className="mt-3 font-display text-3xl font-bold">Create account</h2>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <input className="input" placeholder="First name" value={registerData.firstName} onChange={(e) => setRegisterData({ ...registerData, firstName: e.target.value })} />
                <input className="input" placeholder="Last name" value={registerData.lastName} onChange={(e) => setRegisterData({ ...registerData, lastName: e.target.value })} />
                <input className="input md:col-span-2" type="email" placeholder="Email" value={registerData.email} onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })} />
                <input className="input md:col-span-2" type="password" placeholder="Password" value={registerData.password} onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })} />
                <select className="input md:col-span-2" value={registerData.role} onChange={(e) => setRegisterData({ ...registerData, role: e.target.value })}>
                  <option>Teacher</option>
                  <option>Admin</option>
                </select>
                {isTeacherSignup && (
                  <>
                    <input className="input" placeholder="Subject" value={registerData.subject} onChange={(e) => setRegisterData({ ...registerData, subject: e.target.value })} />
                    <input className="input" placeholder="Phone" value={registerData.phone} onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })} />
                    <input className="input md:col-span-2" placeholder="Badge ID (optional)" value={registerData.badgeId} onChange={(e) => setRegisterData({ ...registerData, badgeId: e.target.value })} />
                  </>
                )}
                <button className="button-primary md:col-span-2" type="submit" disabled={submitting}>
                  {submitting ? 'Creating account...' : 'Create account'}
                </button>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
};
