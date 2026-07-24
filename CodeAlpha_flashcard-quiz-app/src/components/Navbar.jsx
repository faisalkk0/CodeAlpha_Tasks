import { Link, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiBookOpen,
  FiBarChart2,
  FiHome,
  FiLayers,
  FiMenu,
  FiMoon,
  FiSettings,
  FiSun,
  FiX,
} from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

const navLinks = [
  { to: '/', label: 'Dashboard', icon: FiHome },
  { to: '/study', label: 'Study', icon: FiBookOpen },
  { to: '/manage', label: 'Manage', icon: FiLayers },
  { to: '/statistics', label: 'Statistics', icon: FiBarChart2 },
  { to: '/settings', label: 'Settings', icon: FiSettings },
]

/**
 * Top navigation bar — responsive with mobile menu.
 */
export default function Navbar({ sidebarOpen, onToggleSidebar }) {
  const { isDark, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/90">
      <div className="mx-auto  flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label={sidebarOpen ? 'Close menu' : 'Open menu'}
          >
            {sidebarOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>

          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white shadow-md shadow-primary-600/30">
              <FiBookOpen className="h-4.5 w-4.5" />
            </span>
            <span className="hidden text-base font-bold tracking-tight text-slate-900 sm:inline dark:text-white">
              FlashQuiz
            </span>
          </Link>
        </div>

        {/* Desktop nav links */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={toggleTheme}
          className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
        </motion.button>
      </div>
    </header>
  )
}

export { navLinks }
