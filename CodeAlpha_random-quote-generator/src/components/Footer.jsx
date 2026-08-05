import { Link } from 'react-router-dom'
import { FiGithub, FiHeart } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { PERSONAL_LINKS } from '../utils/helpers'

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

        <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1.5">
            Made with <FiHeart className="text-rose-500" /> by Faisal
          </span>
          <a
            href={PERSONAL_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            title="03417267051"
            className="rounded-lg p-1.5 text-emerald-500 transition hover:bg-emerald-50 dark:hover:bg-slate-800"
          >
            <FaWhatsapp size={16} />
          </a>
          <a
            href={PERSONAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-lg p-1.5 transition hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <FiGithub size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
