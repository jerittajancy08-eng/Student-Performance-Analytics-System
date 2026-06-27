import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Users, Brain, BarChart3, LineChart,
  GraduationCap, Info, X, BookOpen
} from 'lucide-react';

const navItems = [
  { to: '/',           icon: BookOpen,         label: 'Home'            },
  { to: '/dashboard',  icon: LayoutDashboard,  label: 'Dashboard'       },
  { to: '/students',   icon: Users,             label: 'Students'        },
  { to: '/prediction', icon: Brain,             label: 'Prediction'      },
  { to: '/analytics',  icon: BarChart3,         label: 'Analytics'       },
  { to: '/models',     icon: LineChart,         label: 'ML Models'       },
  { to: '/about',      icon: Info,              label: 'About'           },
];

export default function Sidebar({ open, onClose }) {
  const location = useLocation();

  return (
    <>
      {/* Mobile backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/30 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: open ? 0 : -280 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-100 shadow-xl lg:translate-x-0 lg:static lg:shadow-none flex flex-col"
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center">
              <GraduationCap size={20} className="text-white" />
            </div>
            <div>
              <p className="font-bold text-slate-800 text-sm leading-tight">EduAnalytics</p>
              <p className="text-xs text-slate-400 leading-tight">Performance System</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-slate-600">
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-thin">
          {navItems.map(({ to, icon: Icon, label }) => {
            const active = to === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(to);

            return (
              <NavLink
                key={to}
                to={to}
                onClick={onClose}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group
                  ${active
                    ? 'bg-gradient-to-r from-primary-500 to-purple-500 text-white shadow-md'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-primary-600'
                  }`}
              >
                <Icon size={18} className={active ? 'text-white' : 'text-slate-400 group-hover:text-primary-500'} />
                {label}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100">
          <p className="text-xs text-slate-400 text-center">v1.0 · Faculty Demo</p>
        </div>
      </motion.aside>
    </>
  );
}
