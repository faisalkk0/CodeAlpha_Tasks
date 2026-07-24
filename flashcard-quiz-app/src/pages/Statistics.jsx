import { motion } from 'framer-motion'
import {
  FiAward,
  FiBarChart2,
  FiBookOpen,
  FiCheckCircle,
  FiFolder,
  FiLayers,
  FiTarget,
} from 'react-icons/fi'
import StatsCard from '../components/StatsCard'
import ProgressBar from '../components/ProgressBar'
import LoadingSkeleton from '../components/LoadingSkeleton'
import { useFlashcards } from '../context/FlashcardContext'
import { CATEGORIES } from '../data/defaultFlashcards'

const BAR_COLORS = [
  'bg-primary-500',
  'bg-sky-500',
  'bg-emerald-500',
  'bg-amber-500',
  'bg-rose-500',
  'bg-violet-500',
]

/**
 * Statistics page with animated charts and summary metrics.
 */
export default function Statistics() {
  const { stats, loading, flashcards } = useFlashcards()

  if (loading) return <LoadingSkeleton />

  const maxCategoryCount = Math.max(1, ...Object.values(stats.categoryCounts))

  const difficultyCounts = flashcards.reduce(
    (acc, card) => {
      acc[card.difficulty] = (acc[card.difficulty] || 0) + 1
      return acc
    },
    { Easy: 0, Medium: 0, Hard: 0 },
  )

  const maxDiff = Math.max(1, ...Object.values(difficultyCounts))

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Statistics
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Track your learning progress and category distribution.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatsCard title="Total Flashcards" value={stats.total} icon={FiLayers} delay={0.05} />
        <StatsCard
          title="Categories"
          value={stats.categoriesCount}
          icon={FiFolder}
          accent="text-sky-600 bg-sky-50 dark:bg-sky-900/30 dark:text-sky-300"
          delay={0.1}
        />
        <StatsCard
          title="Most Used Category"
          value={stats.mostUsedCategory}
          icon={FiBarChart2}
          accent="text-violet-600 bg-violet-50 dark:bg-violet-900/30 dark:text-violet-300"
          delay={0.15}
        />
        <StatsCard
          title="Study Sessions"
          value={stats.studySessions}
          icon={FiBookOpen}
          accent="text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-300"
          delay={0.2}
        />
        <StatsCard
          title="Correctly Reviewed"
          value={stats.correctlyReviewed}
          icon={FiCheckCircle}
          accent="text-amber-600 bg-amber-50 dark:bg-amber-900/30 dark:text-amber-300"
          delay={0.25}
        />
        <StatsCard
          title="Completion"
          value={`${stats.completion}%`}
          icon={FiAward}
          accent="text-rose-600 bg-rose-50 dark:bg-rose-900/30 dark:text-rose-300"
          delay={0.3}
        />
      </section>

      {/* Completion ring-style progress */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <div className="mb-4 flex items-center gap-2">
            <FiTarget className="h-5 w-5 text-primary-600" />
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Completion Overview
            </h2>
          </div>

          <div className="mb-6 flex items-center justify-center">
            <div className="relative h-40 w-40">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  strokeWidth="10"
                  className="stroke-slate-200 dark:stroke-slate-700"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  strokeWidth="10"
                  strokeLinecap="round"
                  className="stroke-primary-600"
                  strokeDasharray={2 * Math.PI * 42}
                  initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
                  animate={{
                    strokeDashoffset:
                      2 * Math.PI * 42 * (1 - stats.completion / 100),
                  }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-slate-900 dark:text-white">
                  {stats.completion}%
                </span>
                <span className="text-xs text-slate-500">complete</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <ProgressBar
              value={stats.total ? Math.round((stats.studied / stats.total) * 100) : 0}
              label={`Studied (${stats.studied})`}
              color="bg-emerald-500"
            />
            <ProgressBar
              value={stats.total ? Math.round((stats.remaining / stats.total) * 100) : 0}
              label={`Remaining (${stats.remaining})`}
              color="bg-amber-500"
            />
          </div>
        </div>

        {/* Category bar chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <h2 className="mb-5 text-lg font-semibold text-slate-900 dark:text-white">
            Cards by Category
          </h2>
          <div className="space-y-4">
            {CATEGORIES.map((cat, i) => {
              const count = stats.categoryCounts[cat] || 0
              const pct = Math.round((count / maxCategoryCount) * 100)
              return (
                <div key={cat}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="font-medium text-slate-600 dark:text-slate-300">{cat}</span>
                    <span className="tabular-nums text-slate-500">{count}</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <motion.div
                      className={`h-full rounded-full ${BAR_COLORS[i % BAR_COLORS.length]}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.6, delay: i * 0.06 }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Difficulty distribution */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <h2 className="mb-5 text-lg font-semibold text-slate-900 dark:text-white">
          Difficulty Distribution
        </h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {Object.entries(difficultyCounts).map(([level, count], i) => {
            const pct = Math.round((count / maxDiff) * 100)
            const colors = {
              Easy: 'bg-emerald-500',
              Medium: 'bg-amber-500',
              Hard: 'bg-rose-500',
            }
            return (
              <div key={level} className="text-center">
                <div className="mx-auto mb-3 flex h-28 w-12 items-end justify-center rounded-xl bg-slate-100 p-1.5 dark:bg-slate-700">
                  <motion.div
                    className={`w-full rounded-lg ${colors[level]}`}
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.max(pct, count > 0 ? 12 : 0)}%` }}
                    transition={{ duration: 0.55, delay: i * 0.1 }}
                  />
                </div>
                <p className="font-semibold text-slate-800 dark:text-slate-100">{level}</p>
                <p className="text-sm text-slate-500">{count} cards</p>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
