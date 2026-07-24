import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <motion.p
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="font-display text-7xl font-semibold text-primary"
      >
        404
      </motion.p>
      <h1 className="mt-4 font-display text-2xl font-semibold text-slate-900 dark:text-white">
        Page not found
      </h1>
      <p className="mt-2 text-slate-500 dark:text-slate-400">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-2xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25"
      >
        Back to Home
      </Link>
    </div>
  )
}

export default NotFound
