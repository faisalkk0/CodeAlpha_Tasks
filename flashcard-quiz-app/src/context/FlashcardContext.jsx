import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import toast from 'react-hot-toast'
import { defaultFlashcards, defaultProgress } from '../data/defaultFlashcards'
import {
  loadFlashcards,
  loadProgress,
  loadSettings,
  saveFlashcards,
  saveProgress,
  saveSettings,
  clearAllData,
} from '../utils/localStorage'
import {
  calcCompletion,
  generateId,
  getCategoryCounts,
  getMostUsedCategory,
  getTodayKey,
} from '../utils/helpers'

const FlashcardContext = createContext(null)

export function FlashcardProvider({ children }) {
  const [flashcards, setFlashcards] = useState([])
  const [progress, setProgress] = useState(defaultProgress)
  const [settings, setSettings] = useState({ confirmDelete: true, showHints: true })
  const [loading, setLoading] = useState(true)

  // Hydrate from localStorage on mount
  useEffect(() => {
    const cards = loadFlashcards()
    let prog = loadProgress()
    const sett = loadSettings()

    // Reset "studied today" if the calendar day changed
    const today = getTodayKey()
    if (prog.studiedDate !== today) {
      prog = { ...prog, studiedToday: 0, studiedDate: today }
      saveProgress(prog)
    }

    setFlashcards(cards)
    setProgress(prog)
    setSettings(sett)
    setLoading(false)
  }, [])

  // Persist flashcards
  useEffect(() => {
    if (!loading) saveFlashcards(flashcards)
  }, [flashcards, loading])

  // Persist progress
  useEffect(() => {
    if (!loading) saveProgress(progress)
  }, [progress, loading])

  // Persist settings
  useEffect(() => {
    if (!loading) saveSettings(settings)
  }, [settings, loading])

  const addFlashcard = useCallback((data) => {
    const now = new Date().toISOString()
    const card = {
      id: generateId(),
      question: data.question.trim(),
      answer: data.answer.trim(),
      category: data.category,
      difficulty: data.difficulty,
      createdAt: now,
      updatedAt: now,
    }
    setFlashcards((prev) => [card, ...prev])
    toast.success('Flashcard created')
    return card
  }, [])

  const updateFlashcard = useCallback((id, data) => {
    setFlashcards((prev) =>
      prev.map((card) =>
        card.id === id
          ? {
              ...card,
              question: data.question.trim(),
              answer: data.answer.trim(),
              category: data.category,
              difficulty: data.difficulty,
              updatedAt: new Date().toISOString(),
            }
          : card,
      ),
    )
    toast.success('Flashcard updated')
  }, [])

  const deleteFlashcard = useCallback((id) => {
    setFlashcards((prev) => prev.filter((card) => card.id !== id))
    setProgress((prev) => ({
      ...prev,
      studiedCardIds: prev.studiedCardIds.filter((cid) => cid !== id),
    }))
    toast.success('Flashcard deleted')
  }, [])

  /** Mark a card as studied (once per card for completion tracking). */
  const markStudied = useCallback((cardId, { correct = false } = {}) => {
    setProgress((prev) => {
      const today = getTodayKey()
      const alreadyStudied = prev.studiedCardIds.includes(cardId)
      const studiedCardIds = alreadyStudied
        ? prev.studiedCardIds
        : [...prev.studiedCardIds, cardId]

      return {
        ...prev,
        studiedDate: today,
        studiedToday: (prev.studiedDate === today ? prev.studiedToday : 0) + 1,
        correctlyReviewed: correct ? prev.correctlyReviewed + 1 : prev.correctlyReviewed,
        studiedCardIds,
        lastStudiedAt: new Date().toISOString(),
      }
    })
  }, [])

  const startStudySession = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      studySessions: prev.studySessions + 1,
      lastStudiedAt: new Date().toISOString(),
    }))
  }, [])

  const resetProgress = useCallback(() => {
    const reset = { ...defaultProgress, studiedDate: getTodayKey() }
    setProgress(reset)
    toast.success('Progress reset')
  }, [])

  const resetAllFlashcards = useCallback(() => {
    clearAllData()
    setFlashcards([...defaultFlashcards])
    setProgress({ ...defaultProgress, studiedDate: getTodayKey() })
    setSettings({ confirmDelete: true, showHints: true })
    toast.success('All flashcards reset to defaults')
  }, [])

  const importFlashcards = useCallback((imported) => {
    if (!Array.isArray(imported) || imported.length === 0) {
      toast.error('Invalid JSON: expected an array of flashcards')
      return false
    }

    const valid = imported.every(
      (c) => c && typeof c.question === 'string' && typeof c.answer === 'string',
    )
    if (!valid) {
      toast.error('Invalid flashcard format')
      return false
    }

    const normalized = imported.map((c) => ({
      id: c.id || generateId(),
      question: c.question.trim(),
      answer: c.answer.trim(),
      category: c.category || 'General Knowledge',
      difficulty: c.difficulty || 'Medium',
      createdAt: c.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }))

    setFlashcards(normalized)
    toast.success(`Imported ${normalized.length} flashcards`)
    return true
  }, [])

  const updateSettings = useCallback((partial) => {
    setSettings((prev) => ({ ...prev, ...partial }))
  }, [])

  const stats = useMemo(() => {
    const total = flashcards.length
    const studied = progress.studiedCardIds.length
    const remaining = Math.max(0, total - studied)
    const completion = calcCompletion(studied, total)
    const categoryCounts = getCategoryCounts(flashcards)
    const mostUsedCategory = getMostUsedCategory(flashcards)

    return {
      total,
      studied,
      remaining,
      completion,
      studiedToday: progress.studiedToday,
      correctlyReviewed: progress.correctlyReviewed,
      studySessions: progress.studySessions,
      categoryCounts,
      mostUsedCategory,
      categoriesCount: Object.keys(categoryCounts).length,
    }
  }, [flashcards, progress])

  const value = useMemo(
    () => ({
      flashcards,
      progress,
      settings,
      loading,
      stats,
      addFlashcard,
      updateFlashcard,
      deleteFlashcard,
      markStudied,
      startStudySession,
      resetProgress,
      resetAllFlashcards,
      importFlashcards,
      updateSettings,
    }),
    [
      flashcards,
      progress,
      settings,
      loading,
      stats,
      addFlashcard,
      updateFlashcard,
      deleteFlashcard,
      markStudied,
      startStudySession,
      resetProgress,
      resetAllFlashcards,
      importFlashcards,
      updateSettings,
    ],
  )

  return (
    <FlashcardContext.Provider value={value}>{children}</FlashcardContext.Provider>
  )
}

export function useFlashcards() {
  const ctx = useContext(FlashcardContext)
  if (!ctx) {
    throw new Error('useFlashcards must be used within a FlashcardProvider')
  }
  return ctx
}
