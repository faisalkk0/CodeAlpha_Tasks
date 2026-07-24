import { motion } from 'framer-motion'

/**
 * Animated progress bar used across Dashboard, Study, and Statistics.
 */
export default function ProgressBar({
  value = 0,
  label,
  showPercent = true,
  color = 'bg-primary-600',
  height = 'h-2.5',
  className = '',
}) {
  const clamped = Math.min(100, Math.max(0, value))

  return (
    <div className={`w-full ${className}`}>
      {(label || showPercent) && (
        <div className="mb-1.5 flex items-center justify-between text-sm">
          {label && (
            <span className="font-medium text-slate-600 dark:text-slate-300">{label}</span>
          )}
          {showPercent && (
            <span className="tabular-nums text-slate-500 dark:text-slate-400">
              {clamped}%
            </span>
          )}
        </div>
      )}
      <div
        className={`w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700 ${height}`}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          className={`${height} rounded-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
