import {
  defaultFlashcards,
  defaultProgress,
  defaultSettings,
} from '../data/defaultFlashcards'

const KEYS = {
  FLASHCARDS: 'flashcard-quiz-app:flashcards',
  PROGRESS: 'flashcard-quiz-app:progress',
  THEME: 'flashcard-quiz-app:theme',
  SETTINGS: 'flashcard-quiz-app:settings',
}

/** Safely parse a JSON value from localStorage. */
function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

/** Persist a value as JSON in localStorage. */
function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error(`Failed to write ${key} to localStorage`, error)
  }
}

/* ---------- Flashcards ---------- */

export function loadFlashcards() {
  const stored = readJSON(KEYS.FLASHCARDS, null)
  if (!stored || !Array.isArray(stored) || stored.length === 0) {
    writeJSON(KEYS.FLASHCARDS, defaultFlashcards)
    return [...defaultFlashcards]
  }
  return stored
}

export function saveFlashcards(flashcards) {
  writeJSON(KEYS.FLASHCARDS, flashcards)
}

/* ---------- Study Progress ---------- */

export function loadProgress() {
  const stored = readJSON(KEYS.PROGRESS, null)
  if (!stored) {
    writeJSON(KEYS.PROGRESS, defaultProgress)
    return { ...defaultProgress }
  }
  return { ...defaultProgress, ...stored }
}

export function saveProgress(progress) {
  writeJSON(KEYS.PROGRESS, progress)
}

/* ---------- Theme ---------- */

export function loadTheme() {
  return localStorage.getItem(KEYS.THEME) || 'light'
}

export function saveTheme(theme) {
  localStorage.setItem(KEYS.THEME, theme)
}

/* ---------- Settings ---------- */

export function loadSettings() {
  const stored = readJSON(KEYS.SETTINGS, null)
  if (!stored) {
    writeJSON(KEYS.SETTINGS, defaultSettings)
    return { ...defaultSettings }
  }
  return { ...defaultSettings, ...stored }
}

export function saveSettings(settings) {
  writeJSON(KEYS.SETTINGS, settings)
}

/** Clear all app data from localStorage (keeps theme). */
export function clearAllData() {
  localStorage.removeItem(KEYS.FLASHCARDS)
  localStorage.removeItem(KEYS.PROGRESS)
  localStorage.removeItem(KEYS.SETTINGS)
}

export { KEYS }
