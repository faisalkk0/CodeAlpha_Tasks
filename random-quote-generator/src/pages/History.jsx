import { motion } from 'framer-motion'
import { FiClock } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import HistoryCard from '../components/HistoryCard'
import EmptyState from '../components/EmptyState'
import { useQuotes } from '../context/QuoteContext'

function History() {
  const { history } = useQuotes()
  const navigate = useNavigate()

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-slate-900 dark:text-white">
          Quote History
        </h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Last {history.length} of 20 viewed quotes.
        </p>
      </motion.div>

      {history.length === 0 ? (
        <EmptyState
          icon={FiClock}
          title="No history yet"
          description="Quotes you view will appear here automatically."
          actionLabel="Get a quote"
          onAction={() => navigate('/')}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {history.map((quote, index) => (
            <HistoryCard key={`${quote.id}-${quote.viewedAt || index}`} quote={quote} index={index} />
          ))}
        </div>
      )}
    </div>
  )
}

export default History
