import { useRef } from 'react'
import { motion } from 'framer-motion'
import {
  FiDownload,
  FiUpload,
  FiTrash2,
  FiClock,
  FiHeart,
  FiSettings,
} from 'react-icons/fi'
import toast from 'react-hot-toast'
import { useQuotes } from '../context/QuoteContext'
import StatsCard from '../components/StatsCard'
import { FiBook, FiEye, FiFolder } from 'react-icons/fi'

function Settings() {
  const fileRef = useRef(null)
  const {
    stats,
    resetFavorites,
    resetHistory,
    exportFavorites,
    importFavorites,
  } = useQuotes()

  const confirmAction = (message, action) => {
    if (window.confirm(message)) action()
  }

  const onFileChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const text = await file.text()
      importFavorites(text)
    } catch {
      toast.error('Could not read file')
    } finally {
      e.target.value = ''
    }
  }

  const actions = [
    {
      icon: FiHeart,
      title: 'Reset Favorites',
      description: 'Remove all saved favorite quotes from this device.',
      button: 'Clear Favorites',
      danger: true,
      onClick: () => confirmAction('Clear all favorites?', resetFavorites),
    },
    {
      icon: FiClock,
      title: 'Clear History',
      description: 'Delete the last 20 viewed quotes from history.',
      button: 'Clear History',
      danger: true,
      onClick: () => confirmAction('Clear view history?', resetHistory),
    },
    {
      icon: FiDownload,
      title: 'Export Favorites',
      description: 'Download your favorites as a JSON file for backup.',
      button: 'Export JSON',
      onClick: exportFavorites,
    },
    {
      icon: FiUpload,
      title: 'Import Favorites',
      description: 'Merge favorites from a previously exported JSON file.',
      button: 'Import JSON',
      onClick: () => fileRef.current?.click(),
    },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="mb-2 flex items-center gap-2 text-primary">
          <FiSettings size={20} />
          <span className="text-sm font-semibold uppercase tracking-wide">Settings</span>
        </div>
        <h1 className="font-display text-3xl font-semibold text-slate-900 dark:text-white">
          Preferences & Data
        </h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Manage favorites, history, and backups. Theme preference is saved automatically.
        </p>
      </motion.div>

      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatsCard icon={FiBook} label="Total Quotes" value={stats.totalQuotes} />
        <StatsCard icon={FiHeart} label="Favorites" value={stats.favoriteQuotes} delay={0.05} />
        <StatsCard icon={FiEye} label="Viewed" value={stats.viewedQuotes} delay={0.1} />
        <StatsCard icon={FiFolder} label="Categories" value={stats.categories} delay={0.15} />
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="application/json,.json"
        className="hidden"
        onChange={onFileChange}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {actions.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900/70"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <item.icon size={18} />
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white">{item.title}</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.description}</p>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={item.onClick}
              className={`mt-4 rounded-2xl px-4 py-2 text-sm font-semibold ${
                item.danger
                  ? 'bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-400'
                  : 'bg-primary text-white shadow-md shadow-indigo-500/25 hover:bg-primary-dark'
              }`}
            >
              {item.button}
            </motion.button>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Settings
