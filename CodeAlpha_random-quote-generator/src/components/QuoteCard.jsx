import { AnimatePresence, motion } from 'framer-motion'
import {
  FaFacebookF,
  FaTwitter,
  FaWhatsapp,
  FaLink,
  FaCopy,
  FaQuoteLeft,
} from 'react-icons/fa'
import { FiRefreshCw } from 'react-icons/fi'
import FavoriteButton from './FavoriteButton'
import { copyToClipboard, formatQuoteForCopy } from '../utils/clipboard'
import { getShareUrls } from '../utils/helpers'

function QuoteCard({ quote, loading, onNewQuote }) {
  if (loading || !quote) {
    return (
      <div className="glass-card w-full rounded-2xl p-6 shadow-xl sm:p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-4 w-20 rounded-lg bg-slate-200 dark:bg-slate-700" />
          <div className="h-6 w-full rounded-lg bg-slate-200 dark:bg-slate-700" />
          <div className="h-6 w-5/6 rounded-lg bg-slate-200 dark:bg-slate-700" />
          <div className="h-6 w-4/6 rounded-lg bg-slate-200 dark:bg-slate-700" />
          <div className="mt-6 h-4 w-32 rounded-lg bg-slate-200 dark:bg-slate-700" />
          <div className="mt-8 flex gap-2">
            <div className="h-10 w-28 rounded-2xl bg-slate-200 dark:bg-slate-700" />
            <div className="h-10 w-10 rounded-2xl bg-slate-200 dark:bg-slate-700" />
            <div className="h-10 w-10 rounded-2xl bg-slate-200 dark:bg-slate-700" />
          </div>
        </div>
      </div>
    )
  }

  const share = getShareUrls(quote)

  const handleCopy = () => copyToClipboard(formatQuoteForCopy(quote))

  const handleCopyLink = () =>
    copyToClipboard(share.link || window.location.href, 'Share link copied')

  const openShare = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer,width=600,height=500')
  }

  return (
    <AnimatePresence mode="wait">
      <motion.article
        key={quote.id}
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.98 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="glass-card w-full rounded-2xl p-6 shadow-xl sm:p-8"
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="rounded-xl bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            {quote.category}
          </span>
          <FaQuoteLeft className="text-primary/30" size={22} />
        </div>

        <blockquote className="font-display text-xl font-medium leading-relaxed text-slate-800 sm:text-2xl dark:text-slate-100">
          &ldquo;{quote.quote}&rdquo;
        </blockquote>

        <p className="mt-5 text-base font-medium text-slate-500 dark:text-slate-400">
          — {quote.author}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onNewQuote}
            className="inline-flex items-center gap-2 rounded-2xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:bg-primary-dark"
          >
            <FiRefreshCw size={16} />
            New Quote
          </motion.button>

          <FavoriteButton quote={quote} />

          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCopy}
            aria-label="Copy quote"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <FaCopy size={14} />
          </motion.button>

          <div className="mx-1 hidden h-6 w-px bg-slate-200 sm:block dark:bg-slate-700" />

          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openShare(share.twitter)}
            aria-label="Twitter"
            title="Twitter"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-sky-500 hover:bg-sky-50 dark:bg-slate-800 dark:hover:bg-slate-700"
          >
            <FaTwitter size={14} />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openShare(share.facebook)}
            aria-label="Facebook"
            title="Facebook"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-blue-600 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-slate-700"
          >
            <FaFacebookF size={14} />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openShare(share.whatsapp)}
            aria-label="Chat on WhatsApp"
            title="WhatsApp: 03417267051"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-emerald-500 hover:bg-emerald-50 dark:bg-slate-800 dark:hover:bg-slate-700"
          >
            <FaWhatsapp size={16} />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCopyLink}
            aria-label="Copy share link"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            title="Copy share link"
          >
            <FaLink size={14} />
          </motion.button>
        </div>

        <p className="mt-4 text-xs text-slate-400 dark:text-slate-500">
          Tip: Press <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-sans dark:bg-slate-800">Space</kbd> for a new quote
        </p>
      </motion.article>
    </AnimatePresence>
  )
}

export default QuoteCard
