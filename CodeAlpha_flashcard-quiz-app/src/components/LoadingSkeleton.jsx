/**
 * Loading skeleton placeholders for initial data hydration.
 */
export default function LoadingSkeleton({ rows = 4 }) {
  return (
    <div className="animate-pulse space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-28 rounded-2xl bg-slate-200 dark:bg-slate-700"
          />
        ))}
      </div>
      <div className="h-4 w-40 rounded bg-slate-200 dark:bg-slate-700" />
      <div className="h-3 w-full rounded-full bg-slate-200 dark:bg-slate-700" />
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={`row-${i}`}
          className="h-20 rounded-2xl bg-slate-200 dark:bg-slate-700"
        />
      ))}
    </div>
  )
}
