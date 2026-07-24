import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiSave, FiX } from 'react-icons/fi'
import { CATEGORIES, DIFFICULTIES } from '../data/defaultFlashcards'
import { validateFlashcard } from '../utils/helpers'

const emptyForm = {
  question: '',
  answer: '',
  category: 'Programming',
  difficulty: 'Easy',
}

/**
 * Create / edit flashcard form with validation.
 */
export default function FlashcardForm({
  initialValues = null,
  onSubmit,
  onCancel,
  submitLabel = 'Save Flashcard',
}) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (initialValues) {
      setForm({
        question: initialValues.question || '',
        answer: initialValues.answer || '',
        category: initialValues.category || 'Programming',
        difficulty: initialValues.difficulty || 'Easy',
      })
    } else {
      setForm(emptyForm)
    }
    setErrors({})
  }, [initialValues])

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validation = validateFlashcard(form)
    if (Object.keys(validation).length > 0) {
      setErrors(validation)
      return
    }
    onSubmit(form)
    if (!initialValues) setForm(emptyForm)
  }

  const fieldClass = (name) =>
    `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition dark:bg-slate-800 dark:text-slate-100 ${
      errors[name]
        ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20'
        : 'border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 dark:border-slate-600'
    }`

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:p-6"
    >
      <div>
        <label htmlFor="question" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Question
        </label>
        <textarea
          id="question"
          rows={3}
          value={form.question}
          onChange={handleChange('question')}
          placeholder="Enter the question…"
          className={`${fieldClass('question')} resize-y`}
        />
        {errors.question && (
          <p className="mt-1 text-xs text-rose-500">{errors.question}</p>
        )}
      </div>

      <div>
        <label htmlFor="answer" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Answer
        </label>
        <textarea
          id="answer"
          rows={3}
          value={form.answer}
          onChange={handleChange('answer')}
          placeholder="Enter the answer…"
          className={`${fieldClass('answer')} resize-y`}
        />
        {errors.answer && <p className="mt-1 text-xs text-rose-500">{errors.answer}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="category" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Category
          </label>
          <select
            id="category"
            value={form.category}
            onChange={handleChange('category')}
            className={fieldClass('category')}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="mt-1 text-xs text-rose-500">{errors.category}</p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Difficulty
          </label>
          <div className="flex gap-2">
            {DIFFICULTIES.map((level) => {
              const active = form.difficulty === level
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => {
                    setForm((prev) => ({ ...prev, difficulty: level }))
                    if (errors.difficulty) {
                      setErrors((prev) => {
                        const next = { ...prev }
                        delete next.difficulty
                        return next
                      })
                    }
                  }}
                  className={`flex-1 rounded-xl px-2 py-2.5 text-sm font-medium transition ${
                    active
                      ? 'bg-primary-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600'
                  }`}
                >
                  {level}
                </button>
              )
            })}
          </div>
          {errors.difficulty && (
            <p className="mt-1 text-xs text-rose-500">{errors.difficulty}</p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap justify-end gap-3 pt-2">
        {onCancel && (
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={onCancel}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <FiX className="h-4 w-4" /> Cancel
          </motion.button>
        )}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary-600/20 transition hover:bg-primary-700"
        >
          <FiSave className="h-4 w-4" /> {submitLabel}
        </motion.button>
      </div>
    </motion.form>
  )
}
