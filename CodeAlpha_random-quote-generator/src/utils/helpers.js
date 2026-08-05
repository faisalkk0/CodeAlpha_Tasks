import axios from 'axios'
import { quotes as localQuotes, CATEGORIES } from '../data/quotes'

/**
 * Shared helpers for quote selection, filtering, sharing, and API fallback.
 */

const GRADIENTS = [
  'from-indigo-100 via-white to-sky-100',
  'from-violet-100 via-white to-indigo-50',
  'from-sky-100 via-white to-indigo-100',
  'from-blue-50 via-indigo-50 to-white',
  'from-indigo-50 via-slate-50 to-violet-100',
]

const DARK_GRADIENTS = [
  'from-slate-950 via-indigo-950 to-slate-900',
  'from-slate-900 via-slate-950 to-indigo-950',
  'from-indigo-950 via-slate-950 to-slate-900',
  'from-slate-950 via-slate-900 to-violet-950',
  'from-slate-900 via-indigo-950 to-slate-950',
]

export function getRandomGradient(isDark = false) {
  const pool = isDark ? DARK_GRADIENTS : GRADIENTS
  return pool[Math.floor(Math.random() * pool.length)]
}

export function getRandomQuote(list, excludeId = null) {
  if (!list?.length) return null
  if (list.length === 1) return list[0]

  let next
  let attempts = 0
  do {
    next = list[Math.floor(Math.random() * list.length)]
    attempts += 1
  } while (next.id === excludeId && attempts < 20)

  return next
}

export function filterQuotes(list, { category = 'All', search = '' } = {}) {
  const query = search.trim().toLowerCase()

  return list.filter((q) => {
    const matchesCategory = category === 'All' || q.category === category
    if (!matchesCategory) return false
    if (!query) return true

    return (
      q.quote.toLowerCase().includes(query) ||
      q.author.toLowerCase().includes(query) ||
      q.category.toLowerCase().includes(query)
    )
  })
}

export function getUniqueCategories(list = localQuotes) {
  const set = new Set(list.map((q) => q.category))
  return CATEGORIES.filter((c) => set.has(c))
}

/**
 * Try Quotable API; fall back to local data on failure.
 */
export async function fetchRandomQuoteFromApi(category) {
  try {
    const params = { maxLength: 200 }
    if (category && category !== 'All') {
      params.tags = category.toLowerCase()
    }

    const { data } = await axios.get('https://api.quotable.io/random', {
      params,
      timeout: 4000,
    })

    return {
      id: data._id || `api-${Date.now()}`,
      quote: data.content,
      author: data.author,
      category: category !== 'All' ? category : data.tags?.[0] || 'Wisdom',
      fromApi: true,
    }
  } catch {
    return null
  }
}

/** Personal contact / profile links */
export const PERSONAL_LINKS = {
  whatsapp: 'https://wa.me/923417267051',
  github: 'https://github.com/faisalkk0',
  // Paste your profile URLs here when you have them:
  twitter: '',
  facebook: '',
}

export function getShareUrls(quote) {
  const text = encodeURIComponent(`"${quote.quote}" — ${quote.author}`)
  const url = encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')

  return {
    // Use personal profiles when set; otherwise fall back to quote share
    twitter:
      PERSONAL_LINKS.twitter ||
      `https://twitter.com/intent/tweet?text=${text}`,
    facebook:
      PERSONAL_LINKS.facebook ||
      `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`,
    whatsapp: PERSONAL_LINKS.whatsapp,
    link: typeof window !== 'undefined' ? window.location.href : '',
  }
}

export function downloadJson(data, filename = 'favorites.json') {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function parseImportedFavorites(raw) {
  const data = typeof raw === 'string' ? JSON.parse(raw) : raw
  if (!Array.isArray(data)) throw new Error('Invalid format: expected an array')

  return data
    .filter((item) => item && typeof item.quote === 'string' && typeof item.author === 'string')
    .map((item, index) => ({
      id: item.id ?? `imported-${Date.now()}-${index}`,
      quote: item.quote,
      author: item.author,
      category: item.category || 'Wisdom',
    }))
}

export { localQuotes, CATEGORIES }
