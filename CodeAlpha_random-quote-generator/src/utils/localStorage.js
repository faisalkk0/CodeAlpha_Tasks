/**
 * LocalStorage helpers for favorites, history, theme, and settings.
 */

const KEYS = {
  favorites: 'rqg_favorites',
  history: 'rqg_history',
  theme: 'rqg_theme',
  settings: 'rqg_settings',
}

const MAX_HISTORY = 20

export function getItem(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function setItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function removeItem(key) {
  try {
    localStorage.removeItem(key)
    return true
  } catch {
    return false
  }
}

/* ---------- Favorites ---------- */

export function getFavorites() {
  return getItem(KEYS.favorites, [])
}

export function saveFavorites(favorites) {
  return setItem(KEYS.favorites, favorites)
}

export function addFavorite(quote) {
  const favorites = getFavorites()
  if (favorites.some((f) => f.id === quote.id)) return favorites
  const updated = [quote, ...favorites]
  saveFavorites(updated)
  return updated
}

export function removeFavorite(id) {
  const updated = getFavorites().filter((f) => f.id !== id)
  saveFavorites(updated)
  return updated
}

export function clearFavorites() {
  saveFavorites([])
  return []
}

export function isFavorite(id) {
  return getFavorites().some((f) => f.id === id)
}

/* ---------- History ---------- */

export function getHistory() {
  return getItem(KEYS.history, [])
}

export function addToHistory(quote) {
  if (!quote) return getHistory()
  let history = getHistory().filter((h) => h.id !== quote.id)
  history = [{ ...quote, viewedAt: new Date().toISOString() }, ...history].slice(0, MAX_HISTORY)
  setItem(KEYS.history, history)
  return history
}

export function clearHistory() {
  setItem(KEYS.history, [])
  return []
}

/* ---------- Theme ---------- */

export function getTheme() {
  return getItem(KEYS.theme, 'light')
}

export function saveTheme(theme) {
  return setItem(KEYS.theme, theme)
}

/* ---------- Settings ---------- */

export function getSettings() {
  return getItem(KEYS.settings, {})
}

export function saveSettings(settings) {
  return setItem(KEYS.settings, settings)
}

export { KEYS, MAX_HISTORY }
