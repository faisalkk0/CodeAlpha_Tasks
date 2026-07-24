import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiAward,
  FiBookOpen,
  FiCheckCircle,
  FiLayers,
  FiPlay,
  FiPlus,
  FiTarget,
} from 'react-icons/fi'
import StatsCard from '../components/StatsCard'
import ProgressBar from '../components/ProgressBar'
import LoadingSkeleton from '../components/LoadingSkeleton'
import EmptyState from '../components/EmptyState'
import { useFlashcards } from '../context/FlashcardContext'
import { difficultyClasses, formatDate } from '../utils/helpers'

/**
 * Dashboard — overview stats, progress, and recent flashcards.
 */
export default function Dashboard() {
  const { flashcards, stats, loading } = useFlashcards()

  if (loading) return <LoadingSkeleton />

  const recent = [...flashcards]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 5)

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-600 via-primary-600 to-primary-800 p-6 text-white shadow-lg shadow-primary-600/20 sm:p-8"
      >
        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10" />
        <div className="absolute -bottom-10 right-20 h-32 w-32 rounded-full bg-white/5" />
        <div className="relative">
          <p className="text-sm font-medium text-primary-100">Welcome back</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Ready to study?
          </h1>
          <p className="mt-2 max-w-lg text-sm text-primary-100 sm:text-base">
            You have {stats.remaining} cards remaining. Keep your streak going and
            master your flashcards today.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/study"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-primary-700 shadow-sm transition hover:bg-primary-50"
            >
              <FiPlay className="h-4 w-4" /> Start Studying
            </Link>
            <Link
              to="/manage"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              <FiPlus className="h-4 w-4" /> Add Flashcard
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Stats */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Total Flashcards"
          value={stats.total}
          icon={FiLayers}
          delay={0.05}
        />
        <StatsCard
          title="Studied Today"
          value={stats.studiedToday}
          icon={FiBookOpen}
          accent="text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-300"
          delay={0.1}
        />
        <StatsCard
          title="Remaining Cards"
          value={stats.remaining}
          icon={FiTarget}
          accent="text-amber-600 bg-amber-50 dark:bg-amber-900/30 dark:text-amber-300"
          delay={0.15}
        />
        <StatsCard
          title="Completion"
          value={`${stats.completion}%`}
          icon={FiAward}
          accent="text-sky-600 bg-sky-50 dark:bg-sky-900/30 dark:text-sky-300"
          delay={0.2}
        />
      </section>

      {/* Progress */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <FiCheckCircle className="h-5 w-5 text-primary-600" />
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Overall Progress
          </h2>
        </div>
        <ProgressBar
          value={stats.completion}
          label={`${stats.studied} of ${stats.total} cards studied`}
          height="h-3"
        />
      </section>

      {/* Recent flashcards */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Recent Flashcards
          </h2>
          <Link
            to="/manage"
            className="text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400"
          >
            View all
          </Link>
        </div>

        {recent.length === 0 ? (
          <EmptyState
            action={
              <Link
                to="/manage"
                className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <FiPlus className="h-4 w-4" /> Create Flashcard
              </Link>
            }
          />
        ) : (
          <ul className="space-y-3">
            {recent.map((card, i) => (
              <motion.li
                key={card.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-800"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="font-medium text-slate-800 dark:text-slate-100">
                    {card.question}
                  </p>
                  <div className="flex gap-2">
                    <span className="rounded-lg bg-primary-50 px-2 py-0.5 text-xs font-semibold text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                      {card.category}
                    </span>
                    <span
                      className={`rounded-lg px-2 py-0.5 text-xs font-semibold ${difficultyClasses(card.difficulty)}`}
                    >
                      {card.difficulty}
                    </span>
                  </div>
                </div>
                <p className="mt-1 line-clamp-1 text-sm text-slate-500 dark:text-slate-400">
                  {card.answer}
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  Updated {formatDate(card.updatedAt)}
                </p>
              </motion.li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
