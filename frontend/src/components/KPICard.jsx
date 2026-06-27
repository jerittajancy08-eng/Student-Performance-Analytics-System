import { motion } from 'framer-motion';

export default function KPICard({ title, value, subtitle, icon: Icon, color = 'blue', delay = 0 }) {
  const colorMap = {
    blue:   { bg: 'from-primary-500 to-primary-600',  light: 'bg-primary-50', text: 'text-primary-600'  },
    purple: { bg: 'from-purple-500 to-purple-600',    light: 'bg-purple-50',  text: 'text-purple-600'  },
    emerald:{ bg: 'from-emerald-500 to-emerald-600',  light: 'bg-emerald-50', text: 'text-emerald-600' },
    rose:   { bg: 'from-rose-500 to-rose-600',        light: 'bg-rose-50',    text: 'text-rose-600'    },
    amber:  { bg: 'from-amber-500 to-amber-600',      light: 'bg-amber-50',   text: 'text-amber-600'   },
    cyan:   { bg: 'from-cyan-500 to-cyan-600',        light: 'bg-cyan-50',    text: 'text-cyan-600'    },
    indigo: { bg: 'from-indigo-500 to-indigo-600',    light: 'bg-indigo-50',  text: 'text-indigo-600'  },
    pink:   { bg: 'from-pink-500 to-pink-600',        light: 'bg-pink-50',    text: 'text-pink-600'    },
  };

  const c = colorMap[color] || colorMap.blue;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="card hover:shadow-card-hover transition-shadow duration-300 flex items-start gap-4"
    >
      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${c.bg} flex items-center justify-center flex-shrink-0 shadow-md`}>
        {Icon && <Icon size={22} className="text-white" />}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide truncate">{title}</p>
        <p className="text-2xl font-bold text-slate-800 mt-0.5 leading-tight">{value}</p>
        {subtitle && <p className={`text-xs mt-1 font-medium ${c.text} truncate`}>{subtitle}</p>}
      </div>
    </motion.div>
  );
}
