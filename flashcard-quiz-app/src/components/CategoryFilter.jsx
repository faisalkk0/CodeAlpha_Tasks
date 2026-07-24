import { CATEGORIES } from '../data/defaultFlashcards'

/**
 * Horizontal category filter chips.
 */
export default function CategoryFilter({ value = 'All', onChange }) {
  const options = ['All', ...CATEGORIES]

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
      {options.map((cat) => {
        const active = value === cat
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onChange(cat)}
            className={`rounded-xl px-3.5 py-1.5 text-sm font-medium transition ${
              active
                ? 'bg-primary-600 text-white shadow-sm shadow-primary-600/25'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600'
            }`}
          >
            {cat}
          </button>
        )
      })}
    </div>
  )
}
