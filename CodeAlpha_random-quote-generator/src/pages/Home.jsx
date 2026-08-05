import { useCallback, useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { FiBook, FiEye, FiFolder, FiHeart } from 'react-icons/fi'
import QuoteCard from '../components/QuoteCard'
import SearchBar from '../components/SearchBar'
import CategoryFilter from '../components/CategoryFilter'
import StatsCard from '../components/StatsCard'
import EmptyState from '../components/EmptyState'
import { useTheme } from '../context/ThemeContext'
import { useQuotes } from '../context/QuoteContext'
import {
  filterQuotes,
  fetchRandomQuoteFromApi,
  getRandomGradient,
  getRandomQuote,
  localQuotes,
} from '../utils/helpers'

function Home() {
  const { isDark } = useTheme()
  const { stats, recordView } = useQuotes()

  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [currentQuote, setCurrentQuote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [gradient, setGradient] = useState(() => getRandomGradient(false))

  const filtered = useMemo(
    () => filterQuotes(localQuotes, { category, search }),
    [category, search]
  )

  const loadQuote = useCallback(
    async (excludeId = null) => {
      setLoading(true)
      setGradient(getRandomGradient(isDark))

      // Prefer local filtered pool; try API only when showing unfiltered randoms
      let next = null
      if (category === 'All' && !search.trim()) {
        next = await fetchRandomQuoteFromApi(category)
      }

      if (!next) {
        const pool = filtered.length ? filtered : localQuotes
        next = getRandomQuote(pool, excludeId)
      }

      setCurrentQuote(next)
      recordView(next)
      setLoading(false)
    },
    [category, search, filtered, isDark, recordView]
  )

  // Refresh gradient when theme changes
  useEffect(() => {
    setGradient(getRandomGradient(isDark))
  }, [isDark])

  // Initial load + when filters change
  useEffect(() => {
    loadQuote()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, search])

  // Spacebar → new quote (ignore when typing in inputs)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code !== 'Space' && e.key !== ' ') return
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable) return
      e.preventDefault()
      loadQuote(currentQuote?.id)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [loadQuote, currentQuote?.id])

  return (
    <div className={`min-h-full bg-gradient-to-br transition-colors duration-500 ${gradient}`}>
      <div className="mx-auto  max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h1 className="font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Random Quote Generator
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-slate-500 dark:text-slate-400">
            Discover inspiration across categories — save favorites, share wisdom, and track your journey.
          </p>
        </motion.div>

        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatsCard icon={FiBook} label="Total Quotes" value={stats.totalQuotes} delay={0.05} />
          <StatsCard icon={FiHeart} label="Favorites" value={stats.favoriteQuotes} delay={0.1} />
          <StatsCard icon={FiEye} label="Viewed" value={stats.viewedQuotes} delay={0.15} />
          <StatsCard icon={FiFolder} label="Categories" value={stats.categories} delay={0.2} />
        </div>

        <div className="mb-6 space-y-4">
          <SearchBar value={search} onChange={setSearch} />
          <CategoryFilter selected={category} onSelect={setCategory} />
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No quotes found"
            description="Try a different category or search term."
            actionLabel="Clear filters"
            onAction={() => {
              setCategory('All')
              setSearch('')
            }}
          />
        ) : (
          <div className="mx-auto  max-w-3xl">
            <QuoteCard
              quote={currentQuote}
              loading={loading}
              onNewQuote={() => loadQuote(currentQuote?.id)}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default Home
