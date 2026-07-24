import { motion } from 'framer-motion'
import { FiEye, FiEyeOff } from 'react-icons/fi'
import { difficultyClasses } from '../utils/helpers'

/**
 * Single flashcard with 3D flip animation for question/answer.
 */
export default function Flashcard({
  card,
  showAnswer,
  onToggleAnswer,
  className = '',
}) {
  if (!card) return null

  return (
    <div className={`w-full ${className}`}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded-lg bg-primary-50 px-2.5 py-1 text-xs font-semibold text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
          {card.category}
        </span>
        <span
          className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${difficultyClasses(card.difficulty)}`}
        >
          {card.difficulty}
        </span>
      </div>

      <div className="perspective-1000 w-full">
        <motion.div
          className="relative min-h-[220px] w-full preserve-3d sm:min-h-[260px]"
          animate={{ rotateY: showAnswer ? 180 : 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Front — Question */}
          <div
            className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-lg backface-hidden dark:border-slate-600 dark:from-slate-800 dark:to-slate-900 sm:p-8"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Question
            </p>
            <p className="flex-1 py-6 text-center text-lg font-semibold leading-relaxed text-slate-800 dark:text-slate-100 sm:text-xl">
              {card.question}
            </p>
            <p className="text-center text-xs text-slate-400">Tap “Show Answer” or press Space</p>
          </div>

          {/* Back — Answer */}
          <div
            className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-primary-200 bg-gradient-to-br from-primary-50 to-white p-6 shadow-lg backface-hidden dark:border-primary-800 dark:from-primary-950 dark:to-slate-900 sm:p-8"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-500">
              Answer
            </p>
            <p className="flex-1 py-6 text-center text-base font-medium leading-relaxed text-slate-700 dark:text-slate-200 sm:text-lg">
              {card.answer}
            </p>
            <p className="text-center text-xs text-slate-400">Press Space to hide</p>
          </div>
        </motion.div>
      </div>

      {onToggleAnswer && (
        <div className="mt-4 flex justify-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={onToggleAnswer}
            className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary-600/25 transition hover:bg-primary-700"
          >
            {showAnswer ? (
              <>
                <FiEyeOff className="h-4 w-4" /> Hide Answer
              </>
            ) : (
              <>
                <FiEye className="h-4 w-4" /> Show Answer
              </>
            )}
          </motion.button>
        </div>
      )}
    </div>
  )
}
