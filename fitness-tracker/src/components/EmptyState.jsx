import { FiInbox } from 'react-icons/fi';

export default function EmptyState({
  title = 'Nothing here yet',
  description = 'Start by logging your first activity.',
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-800">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-700">
        <FiInbox className="h-7 w-7" />
      </span>
      <h3 className="mt-4 text-lg font-semibold text-slate-800 dark:text-white">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function SkeletonCard({ className = '' }) {
  return (
    <div
      className={`animate-pulse rounded-2xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-700 dark:bg-slate-800 ${className}`}
    >
      <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-700" />
      <div className="mt-4 h-8 w-32 rounded bg-slate-200 dark:bg-slate-700" />
      <div className="mt-4 h-2 w-full rounded bg-slate-100 dark:bg-slate-700" />
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <SkeletonCard className="h-72" />
        <SkeletonCard className="h-72" />
      </div>
    </div>
  );
}
