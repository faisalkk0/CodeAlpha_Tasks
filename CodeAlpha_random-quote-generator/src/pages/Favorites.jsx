import { motion } from 'framer-motion'
import { FiHeart } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import HistoryCard from '../components/HistoryCard'
import EmptyState from '../components/EmptyState'
import { useQuotes } from '../context/QuoteContext'

function Favorites() {
  const { favorites, toggleFavorite } = useQuotes()
  const navigate = useNavigate()

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-slate-900 dark:text-white">
          Favorite Quotes
        </h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Your saved inspiration — {favorites.length} quote{favorites.length !== 1 ? 's' : ''}.
        </p>
      </motion.div>

      {favorites.length === 0 ? (
        <EmptyState
          icon={FiHeart}
          title="No favorites yet"
          description="Tap the heart on any quote to save it here."
          actionLabel="Discover quotes"
          onAction={() => navigate('/')}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {favorites.map((quote, index) => (
            <HistoryCard
              key={quote.id}
              quote={quote}
              index={index}
              showRemove
              onRemove={() => toggleFavorite(quote)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Favorites
