import { Link } from 'react-router-dom';
import { FiMenu, FiMoon, FiSun, FiActivity } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import { useFitness } from '../context/FitnessContext';

export default function Navbar({ onMenuClick }) {
  const { isDark, toggleTheme } = useTheme();
  const { profile } = useFitness();

  return (
    <header className="sticky  top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/90">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Open menu"
          >
            <FiMenu className="h-5 w-5" />
          </button>
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white shadow-soft">
              <FiActivity className="h-5 w-5" />
            </span>
            <span className="hidden text-lg font-bold tracking-tight text-slate-800 sm:inline dark:text-white">
              Fit<span className="text-primary">Pulse</span>
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-xl p-2.5 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Toggle theme"
          >
            {isDark ? <FiSun className="h-5 w-5" /> : <FiMoon className="h-5 w-5" />}
          </button>
          <div className="flex items-center gap-2 rounded-2xl bg-slate-50 py-1.5 pl-1.5 pr-3 dark:bg-slate-800">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/15 text-sm font-bold text-primary">
              {(profile?.name || 'U').charAt(0).toUpperCase()}
            </span>
            <span className="hidden max-w-[120px] truncate text-sm font-medium text-slate-700 sm:inline dark:text-slate-200">
              {profile?.name || 'User'}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
