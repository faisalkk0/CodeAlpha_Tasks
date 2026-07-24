import { Link } from 'react-router-dom'
import { FiGithub, FiHeart } from 'react-icons/fi'

function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200/70 bg-white/50 backdrop-blur dark:border-slate-800 dark:bg-slate-950/50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-semibold text-slate-800 dark:text-white">
            Quote<span className="text-primary">Gen</span>
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Premium quotes for everyday inspiration.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-500 dark:text-slate-400">
          <Link to="/" className="hover:text-primary">Home</Link>
          <Link to="/favorites" className="hover:text-primary">Favorites</Link>
          <Link to="/history" className="hover:text-primary">History</Link>
          <Link to="/settings" className="hover:text-primary">Settings</Link>
        </div>

        <p className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
          Made with <FiHeart className="text-rose-500" /> for curious minds
          <FiGithub className="ml-1 opacity-0" aria-hidden />
        </p>
      </div>
    </footer>
  )
}

export default Footer
