import { motion } from 'framer-motion'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { useQuotes } from '../context/QuoteContext'

function FavoriteButton({ quote, size = 18 }) {
  const { isFavorite, toggleFavorite } = useQuotes()
  const active = quote ? isFavorite(quote.id) : false

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => toggleFavorite(quote)}
      aria-label={active ? 'Remove from favorites' : 'Add to favorites'}
      className={`flex h-10 w-10 items-center justify-center rounded-2xl transition-colors ${
        active
          ? 'bg-rose-50 text-rose-500 dark:bg-rose-500/10'
          : 'bg-slate-100 text-slate-500 hover:text-rose-500 dark:bg-slate-800 dark:text-slate-400'
      }`}
    >
      {active ? <FaHeart size={size} /> : <FaRegHeart size={size} />}
    </motion.button>
  )
}

export default FavoriteButton
