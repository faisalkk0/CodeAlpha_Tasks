import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
  FiPlus,
  FiRefreshCw,
  FiShuffle,
  FiX,
} from 'react-icons/fi'
import toast from 'react-hot-toast'
import Flashcard from '../components/Flashcard'
import ProgressBar from '../components/ProgressBar'
import CategoryFilter from '../components/CategoryFilter'
import EmptyState from '../components/EmptyState'
import LoadingSkeleton from '../components/LoadingSkeleton'
import { useFlashcards } from '../context/FlashcardContext'
import { shuffleArray } from '../utils/helpers'

/**
 * Study Mode — one card at a time with keyboard shortcuts.
 * ← Previous · → Next · Space Show/Hide Answer
 */
export default function Study() {
  const { flashcards, loading, stats, markStudied, startStudySession } = useFlashcards()
  const [category, setCategory] = useState('All')
  const [deck, setDeck] = useState([])
  const [index, setIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [sessionStarted, setSessionStarted] = useState(false)

  const filtered = useMemo(() => {
    if (category === 'All') return flashcards
    return flashcards.filter((c) => c.category === category)
  }, [flashcards, category])

  // Sync deck when filtered list changes
  useEffect(() => {
    setDeck(filtered)
    setIndex(0)
    setShowAnswer(false)
  }, [filtered])

  const current = deck[index] || null
  const total = deck.length
  const position = total === 0 ? 0 : index + 1
  const sessionProgress = total === 0 ? 0 : Math.round((position / total) * 100)

  const goPrev = useCallback(() => {
    setShowAnswer(false)
    setIndex((i) => Math.max(0, i - 1))
  }, [])

  const goNext = useCallback(() => {
    setShowAnswer(false)
    setIndex((i) => Math.min(total - 1, i + 1))
  }, [total])

  const toggleAnswer = useCallback(() => {
    setShowAnswer((v) => !v)
  }, [])

  const handleShuffle = () => {
    setDeck((prev) => shuffleArray(prev))
    setIndex(0)
    setShowAnswer(false)
    toast.success('Cards shuffled')
  }

  const handleRestart = () => {
    setIndex(0)
    setShowAnswer(false)
    toast.success('Restarted from the beginning')
  }

  const handleReview = (correct) => {
    if (!current) return
    if (!sessionStarted) {
      startStudySession()
      setSessionStarted(true)
    }
    markStudied(current.id, { correct })
    toast.success(correct ? 'Marked as known' : 'Marked for review')
    if (index < total - 1) {
      goNext()
    }
  }

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
        return
      }
      if (e.code === 'ArrowLeft') {
        e.preventDefault()
        goPrev()
      } else if (e.code === 'ArrowRight') {
        e.preventDefault()
        goNext()
      } else if (e.code === 'Space') {
        e.preventDefault()
        toggleAnswer()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goPrev, goNext, toggleAnswer])

  if (loading) return <LoadingSkeleton rows={2} />

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Study Mode
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Use ← → to navigate and Space to flip the card.
        </p>
      </div>

      <CategoryFilter value={category} onChange={setCategory} />

      {total === 0 ? (
        <EmptyState
          title="No cards to study"
          message="Add flashcards or pick another category."
          action={
            <Link
              to="/manage"
              className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <FiPlus className="h-4 w-4" /> Manage Cards
            </Link>
          }
        />
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold tabular-nums text-slate-600 dark:text-slate-300">
              Card {position} / {total}
            </p>
            <div className="flex flex-wrap gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={handleShuffle}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <FiShuffle className="h-4 w-4" /> Shuffle
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={handleRestart}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <FiRefreshCw className="h-4 w-4" /> Restart
              </motion.button>
            </div>
          </div>

          <ProgressBar value={sessionProgress} label="Session progress" height="h-2" />

          <Flashcard
            card={current}
            showAnswer={showAnswer}
            onToggleAnswer={toggleAnswer}
          />

          <div className="flex flex-wrap items-center justify-center gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={goPrev}
              disabled={index === 0}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <FiChevronLeft className="h-4 w-4" /> Previous
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => handleReview(false)}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-medium text-rose-700 transition hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-900/30 dark:text-rose-300"
            >
              <FiX className="h-4 w-4" /> Still Learning
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => handleReview(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-700 transition hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300"
            >
              <FiCheck className="h-4 w-4" /> Got It
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={goNext}
              disabled={index >= total - 1}
              className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next <FiChevronRight className="h-4 w-4" />
            </motion.button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
            <p className="mb-2 text-sm font-medium text-slate-600 dark:text-slate-300">
              Overall completion
            </p>
            <ProgressBar
              value={stats.completion}
              label={`${stats.studied} studied · ${stats.remaining} remaining · ${stats.correctlyReviewed} correct`}
              color="bg-emerald-500"
            />
          </div>
        </>
      )}
    </div>
  )
}
