import { Menu, Bell, GraduationCap } from 'lucide-react';

export default function Navbar({ onMenuClick, title }) {
  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-slate-100 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden text-slate-500 hover:text-primary-600 transition-colors"
        >
          <Menu size={22} />
        </button>
        <div>
          <h1 className="font-bold text-slate-800 text-lg leading-tight">{title}</h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-primary-50 to-purple-50 border border-primary-100 px-4 py-2 rounded-full text-sm font-medium text-primary-600">
          <GraduationCap size={15} />
          <span>Faculty Portal</span>
        </div>
      </div>
    </header>
  );
}
