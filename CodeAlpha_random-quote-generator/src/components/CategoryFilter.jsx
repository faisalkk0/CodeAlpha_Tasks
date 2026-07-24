import { motion } from 'framer-motion'
import { CATEGORIES } from '../data/quotes'

function CategoryFilter({ selected, onSelect }) {
  const items = ['All', ...CATEGORIES]

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
      {items.map((category, index) => {
        const active = selected === category
        return (
          <motion.button
            key={category}
            type="button"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.02 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(category)}
            className={`shrink-0 rounded-2xl px-4 py-2 text-sm font-medium transition-all ${
              active
                ? 'bg-primary text-white shadow-md shadow-indigo-500/30'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            {category}
          </motion.button>
        )
      })}
    </div>
  )
}

export default CategoryFilter
