import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  FiDownload,
  FiMoon,
  FiRefreshCw,
  FiSun,
  FiUpload,
} from 'react-icons/fi'
import toast from 'react-hot-toast'
import ConfirmModal from '../components/ConfirmModal'
import { useTheme } from '../context/ThemeContext'
import { useFlashcards } from '../context/FlashcardContext'
import { downloadJSON } from '../utils/helpers'

/**
 * Settings — theme, import/export, reset, preferences.
 */
export default function Settings() {
  const { isDark, toggleTheme } = useTheme()
  const {
    flashcards,
    progress,
    settings,
    updateSettings,
    resetAllFlashcards,
    resetProgress,
    importFlashcards,
  } = useFlashcards()

  const fileRef = useRef(null)
  const [resetOpen, setResetOpen] = useState(false)
  const [progressResetOpen, setProgressResetOpen] = useState(false)

  const handleExport = () => {
    downloadJSON('flashcards-export.json', {
      flashcards,
      progress,
      exportedAt: new Date().toISOString(),
      version: 1,
    })
    toast.success('Flashcards exported')
  }

  const handleImportClick = () => fileRef.current?.click()

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      const text = await file.text()
      const parsed = JSON.parse(text)
      const list = Array.isArray(parsed) ? parsed : parsed.flashcards
      importFlashcards(list)
    } catch {
      toast.error('Could not parse JSON file')
    } finally {
      e.target.value = ''
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Settings
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Customize your experience and manage your data.
        </p>
      </div>

      {/* Appearance */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:p-6">
        <h2 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">
          Appearance
        </h2>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-medium text-slate-800 dark:text-slate-100">Dark Mode</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Switch between light and dark themes. Preference is saved locally.
            </p>
          </div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={toggleTheme}
            className={`relative flex h-10 w-[4.5rem] items-center rounded-full px-1 transition ${
              isDark ? 'bg-primary-600' : 'bg-slate-200'
            }`}
            aria-label="Toggle dark mode"
          >
            <motion.span
              layout
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-700 shadow"
              animate={{ x: isDark ? 26 : 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            >
              {isDark ? <FiMoon className="h-4 w-4" /> : <FiSun className="h-4 w-4" />}
            </motion.span>
          </motion.button>
        </div>
      </section>

      {/* Preferences */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:p-6">
        <h2 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">
          Preferences
        </h2>
        <label className="flex cursor-pointer items-center justify-between gap-4">
          <div>
            <p className="font-medium text-slate-800 dark:text-slate-100">
              Confirm before delete
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Show a confirmation modal when deleting flashcards.
            </p>
          </div>
          <input
            type="checkbox"
            checked={settings.confirmDelete}
            onChange={(e) => updateSettings({ confirmDelete: e.target.checked })}
            className="h-5 w-5 rounded accent-primary-600"
          />
        </label>
      </section>

      {/* Data */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:p-6">
        <h2 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">
          Data Management
        </h2>
        <div className="space-y-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={handleExport}
            className="flex w-full items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-left transition hover:bg-slate-50 dark:border-slate-600 dark:hover:bg-slate-700"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-900/40 dark:text-sky-300">
              <FiDownload className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-medium text-slate-800 dark:text-slate-100">
                Export JSON
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                Download all flashcards and progress as a JSON file.
              </span>
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={handleImportClick}
            className="flex w-full items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-left transition hover:bg-slate-50 dark:border-slate-600 dark:hover:bg-slate-700"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300">
              <FiUpload className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-medium text-slate-800 dark:text-slate-100">
                Import JSON
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                Replace your library with flashcards from a JSON file.
              </span>
            </span>
          </motion.button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={handleImportFile}
          />

          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => setProgressResetOpen(true)}
            className="flex w-full items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-left transition hover:bg-slate-50 dark:border-slate-600 dark:hover:bg-slate-700"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300">
              <FiRefreshCw className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-medium text-slate-800 dark:text-slate-100">
                Reset Progress
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                Clear study stats while keeping your flashcards.
              </span>
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => setResetOpen(true)}
            className="flex w-full items-center gap-3 rounded-xl border border-rose-200 px-4 py-3 text-left transition hover:bg-rose-50 dark:border-rose-800 dark:hover:bg-rose-900/20"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-900/40 dark:text-rose-300">
              <FiRefreshCw className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-medium text-rose-700 dark:text-rose-300">
                Reset All Flashcards
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                Restore the 15 default sample cards and clear progress.
              </span>
            </span>
          </motion.button>
        </div>
      </section>

      <p className="text-center text-xs text-slate-400">
        FlashQuiz · Data stored locally in your browser
      </p>

      <ConfirmModal
        open={resetOpen}
        title="Reset all flashcards?"
        message="This restores the default sample set and clears your study progress. Custom cards will be lost."
        confirmLabel="Reset Everything"
        onConfirm={() => {
          resetAllFlashcards()
          setResetOpen(false)
        }}
        onCancel={() => setResetOpen(false)}
      />

      <ConfirmModal
        open={progressResetOpen}
        title="Reset study progress?"
        message="Your flashcards will stay intact. Studied counts and sessions will be cleared."
        confirmLabel="Reset Progress"
        danger={false}
        onConfirm={() => {
          resetProgress()
          setProgressResetOpen(false)
        }}
        onCancel={() => setProgressResetOpen(false)}
      />
    </div>
  )
}
