import { motion } from 'framer-motion';

const accentClasses = {
  signal: 'bg-signal/10 text-signal',
  ember: 'bg-ember/10 text-ember',
  solar: 'bg-solar/10 text-solar',
};

export const StatCard = ({ title, value, subtitle, accent = 'signal' }) => {
  const badgeClass = accentClasses[accent] || accentClasses.signal;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="panel p-5"
    >
      <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
      <div className="mt-4 flex items-end justify-between">
        <h3 className="font-display text-3xl font-bold">{value}</h3>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeClass}`}>Live</span>
      </div>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
    </motion.div>
  );
};
