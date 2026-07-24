import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import {
  addFavorite,
  addToHistory,
  clearFavorites,
  clearHistory,
  getFavorites,
  getHistory,
  removeFavorite,
  saveFavorites,
} from '../utils/localStorage'
import { downloadJson, parseImportedFavorites } from '../utils/helpers'
import { localQuotes } from '../utils/helpers'

const QuoteContext = createContext(null)

export function QuoteProvider({ children }) {
  const [favorites, setFavorites] = useState(() => getFavorites())
  const [history, setHistory] = useState(() => getHistory())

  const isFavorite = useCallback(
    (id) => favorites.some((f) => f.id === id),
    [favorites]
  )

  const toggleFavorite = useCallback((quote) => {
    if (!quote) return
    if (favorites.some((f) => f.id === quote.id)) {
      setFavorites(removeFavorite(quote.id))
      toast.success('Removed from favorites')
    } else {
      setFavorites(addFavorite(quote))
      toast.success('Added to favorites')
    }
  }, [favorites])

  const recordView = useCallback((quote) => {
    if (!quote) return
    setHistory(addToHistory(quote))
  }, [])

  const resetFavorites = useCallback(() => {
    setFavorites(clearFavorites())
    toast.success('Favorites cleared')
  }, [])

  const resetHistory = useCallback(() => {
    setHistory(clearHistory())
    toast.success('History cleared')
  }, [])

  const exportFavorites = useCallback(() => {
    downloadJson(favorites, 'quote-favorites.json')
    toast.success('Favorites exported')
  }, [favorites])

  const importFavorites = useCallback((fileText) => {
    try {
      const imported = parseImportedFavorites(fileText)
      const map = new Map()
      ;[...favorites, ...imported].forEach((q) => map.set(q.id, q))
      const merged = Array.from(map.values())
      saveFavorites(merged)
      setFavorites(merged)
      toast.success(`Imported ${imported.length} quote(s)`)
      return true
    } catch {
      toast.error('Invalid JSON file')
      return false
    }
  }, [favorites])

  const stats = useMemo(
    () => ({
      totalQuotes: localQuotes.length,
      favoriteQuotes: favorites.length,
      viewedQuotes: history.length,
      categories: new Set(localQuotes.map((q) => q.category)).size,
    }),
    [favorites.length, history.length]
  )

  const value = {
    favorites,
    history,
    stats,
    isFavorite,
    toggleFavorite,
    recordView,
    resetFavorites,
    resetHistory,
    exportFavorites,
    importFavorites,
  }

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
}

export function useQuotes() {
  const ctx = useContext(QuoteContext)
  if (!ctx) throw new Error('useQuotes must be used within QuoteProvider')
  return ctx
}

export default QuoteContext
