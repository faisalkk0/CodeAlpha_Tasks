import { motion } from 'framer-motion'
import { FaCopy, FaTrash } from 'react-icons/fa'
import FavoriteButton from './FavoriteButton'
import { copyToClipboard, formatQuoteForCopy } from '../utils/clipboard'

function HistoryCard({ quote, index = 0, onRemove, showRemove = false }) {
  if (!quote) return null

  return (
    <motion.article
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.04 }}
      whileHover={{ scale: 1.01 }}
      className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/70"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="rounded-lg bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
          {quote.category}
        </span>
        {quote.viewedAt && (
          <span className="text-xs text-slate-400">
            {new Date(quote.viewedAt).toLocaleString()}
          </span>
        )}
      </div>

      <p className="font-display text-base leading-relaxed text-slate-800 dark:text-slate-100">
        &ldquo;{quote.quote}&rdquo;
      </p>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">— {quote.author}</p>

      <div className="mt-3 flex items-center gap-2">
        <FavoriteButton quote={quote} size={14} />
        <button
          type="button"
          aria-label="Copy quote"
          onClick={() => copyToClipboard(formatQuoteForCopy(quote))}
          className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700"
        >
          <FaCopy size={12} />
        </button>
        {showRemove && onRemove && (
          <button
            type="button"
            aria-label="Remove"
            onClick={() => onRemove(quote.id)}
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-50 text-rose-500 hover:bg-rose-100 dark:bg-rose-500/10"
          >
            <FaTrash size={12} />
          </button>
        )}
      </div>
    </motion.article>
  )
}

export default HistoryCard
