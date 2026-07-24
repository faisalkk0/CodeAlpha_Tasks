/**
 * Shared helper utilities for the flashcard quiz app.
 */

/** Generate a unique flashcard id. */
export function generateId() {
  return `fc-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

/** Return today's date as YYYY-MM-DD. */
export function getTodayKey() {
  return new Date().toISOString().slice(0, 10)
}

/** Shuffle an array without mutating the original (Fisher–Yates). */
export function shuffleArray(items) {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/** Filter flashcards by search query and optional category. */
export function filterFlashcards(flashcards, { query = '', category = 'All' } = {}) {
  const q = query.trim().toLowerCase()

  return flashcards.filter((card) => {
    const matchesCategory = category === 'All' || card.category === category
    if (!matchesCategory) return false
    if (!q) return true

    return (
      card.question.toLowerCase().includes(q) ||
      card.answer.toLowerCase().includes(q) ||
      card.category.toLowerCase().includes(q)
    )
  })
}

/** Compute completion percentage safely. */
export function calcCompletion(studied, total) {
  if (!total || total <= 0) return 0
  return Math.min(100, Math.round((studied / total) * 100))
}

/** Count cards per category and return the most used one. */
export function getMostUsedCategory(flashcards) {
  if (!flashcards.length) return 'None'

  const counts = flashcards.reduce((acc, card) => {
    acc[card.category] = (acc[card.category] || 0) + 1
    return acc
  }, {})

  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0]
}

/** Build a category → count map for charts. */
export function getCategoryCounts(flashcards) {
  return flashcards.reduce((acc, card) => {
    acc[card.category] = (acc[card.category] || 0) + 1
    return acc
  }, {})
}

/** Difficulty badge color classes. */
export function difficultyClasses(difficulty) {
  switch (difficulty) {
    case 'Easy':
      return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
    case 'Medium':
      return 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
    case 'Hard':
      return 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'
    default:
      return 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
  }
}

/** Validate flashcard form fields. Returns an errors object. */
export function validateFlashcard({ question, answer, category, difficulty }) {
  const errors = {}

  if (!question?.trim()) errors.question = 'Question is required.'
  else if (question.trim().length < 3) errors.question = 'Question must be at least 3 characters.'

  if (!answer?.trim()) errors.answer = 'Answer is required.'
  else if (answer.trim().length < 2) errors.answer = 'Answer must be at least 2 characters.'

  if (!category) errors.category = 'Category is required.'
  if (!difficulty) errors.difficulty = 'Difficulty is required.'

  return errors
}

/** Download a JSON file in the browser. */
export function downloadJSON(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/** Format a date string for display. */
export function formatDate(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}
