import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiEdit2, FiPlus, FiTrash2 } from 'react-icons/fi'
import FlashcardForm from '../components/FlashcardForm'
import SearchBar from '../components/SearchBar'
import CategoryFilter from '../components/CategoryFilter'
import ConfirmModal from '../components/ConfirmModal'
import EmptyState from '../components/EmptyState'
import LoadingSkeleton from '../components/LoadingSkeleton'
import { useFlashcards } from '../context/FlashcardContext'
import { difficultyClasses, filterFlashcards, formatDate } from '../utils/helpers'

/**
 * Manage Cards — list, add, edit, delete flashcards.
 */
export default function ManageCards() {
  const {
    flashcards,
    loading,
    settings,
    addFlashcard,
    updateFlashcard,
    deleteFlashcard,
  } = useFlashcards()

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const filtered = useMemo(
    () => filterFlashcards(flashcards, { query, category }),
    [flashcards, query, category],
  )

  const handleCreate = (data) => {
    addFlashcard(data)
    setShowForm(false)
  }

  const handleUpdate = (data) => {
    if (!editing) return
    updateFlashcard(editing.id, data)
    setEditing(null)
  }

  const requestDelete = (card) => {
    if (settings.confirmDelete) {
      setDeleteTarget(card)
    } else {
      deleteFlashcard(card.id)
    }
  }

  const confirmDelete = () => {
    if (deleteTarget) {
      deleteFlashcard(deleteTarget.id)
      setDeleteTarget(null)
    }
  }

  if (loading) return <LoadingSkeleton />

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Manage Flashcards
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Add, edit, search, and organize your cards.
          </p>
        </div>
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            setEditing(null)
            setShowForm((v) => !v)
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary-600/20 transition hover:bg-primary-700"
        >
          <FiPlus className="h-4 w-4" />
          {showForm ? 'Close Form' : 'Add Flashcard'}
        </motion.button>
      </div>

      <AnimatePresence>
        {showForm && !editing && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <FlashcardForm
              onSubmit={handleCreate}
              onCancel={() => setShowForm(false)}
              submitLabel="Create Flashcard"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {editing && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <div className="mb-2">
              <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100">
                Edit Flashcard
              </h2>
            </div>
            <FlashcardForm
              initialValues={editing}
              onSubmit={handleUpdate}
              onCancel={() => setEditing(null)}
              submitLabel="Save Changes"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-4">
        <SearchBar value={query} onChange={setQuery} />
        <CategoryFilter value={category} onChange={setCategory} />
      </div>

      <p className="text-sm text-slate-500 dark:text-slate-400">
        Showing {filtered.length} of {flashcards.length} cards
      </p>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching flashcards"
          message="Try a different search or category, or create a new card."
          action={
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <FiPlus className="h-4 w-4" /> Add Flashcard
            </button>
          }
        />
      ) : (
        <ul className="space-y-3">
          {filtered.map((card, i) => (
            <motion.li
              key={card.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.03, 0.3) }}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-800 sm:p-5"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap gap-2">
                    <span className="rounded-lg bg-primary-50 px-2 py-0.5 text-xs font-semibold text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                      {card.category}
                    </span>
                    <span
                      className={`rounded-lg px-2 py-0.5 text-xs font-semibold ${difficultyClasses(card.difficulty)}`}
                    >
                      {card.difficulty}
                    </span>
                  </div>
                  <p className="font-semibold text-slate-900 dark:text-white">{card.question}</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{card.answer}</p>
                  <p className="mt-2 text-xs text-slate-400">
                    Updated {formatDate(card.updatedAt)}
                  </p>
                </div>

                <div className="flex shrink-0 gap-2">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setShowForm(false)
                      setEditing(card)
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    <FiEdit2 className="h-4 w-4" /> Edit
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => requestDelete(card)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 px-3 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50 dark:border-rose-800 dark:text-rose-300 dark:hover:bg-rose-900/30"
                  >
                    <FiTrash2 className="h-4 w-4" /> Delete
                  </motion.button>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete flashcard?"
        message={
          deleteTarget
            ? `“${deleteTarget.question}” will be permanently removed.`
            : ''
        }
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
