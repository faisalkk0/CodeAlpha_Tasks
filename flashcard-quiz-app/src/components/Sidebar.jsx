import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FiBookOpen } from 'react-icons/fi'
import { navLinks } from './Navbar'
import { useFlashcards } from '../context/FlashcardContext'

/**
 * Modern sidebar for desktop + slide-over on mobile.
 */
export default function Sidebar({ open, onClose }) {
  const { stats } = useFlashcards()

  const content = (
    <div className="flex h-full flex-col">
      <div className="border-b border-slate-200 px-5 py-5 dark:border-slate-700">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white">
            <FiBookOpen className="h-5 w-5" />
          </span>
          <div>
            <p className="font-bold text-slate-900 dark:text-white">FlashQuiz</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {stats.total} cards · {stats.completion}% done
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {navLinks.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                isActive
                  ? 'bg-primary-600 text-white shadow-md shadow-primary-600/25'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`
            }
          >
            <Icon className="h-4.5 w-4.5" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-slate-200 p-4 dark:border-slate-700">
        <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/80">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Studied today</p>
          <p className="mt-0.5 text-lg font-bold text-slate-900 dark:text-white">
            {stats.studiedToday}
          </p>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 border-r border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900 lg:block">
        {content}
      </aside>

      {/* Mobile slide-over */}
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
              onClick={onClose}
              aria-label="Close sidebar"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              className="fixed left-0 top-0 z-50 h-full w-72 border-r border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900 lg:hidden"
            >
              {content}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
