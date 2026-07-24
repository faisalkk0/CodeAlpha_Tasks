import {
  FiEdit2,
  FiTrash2,
  FiClock,
  FiZap,
  FiNavigation,
} from 'react-icons/fi';
import { FaWalking } from 'react-icons/fa';
import { formatDate, TYPE_COLORS } from '../utils/helpers';

export default function ActivityCard({ activity, onEdit, onDelete }) {
  const color = TYPE_COLORS[activity.type] || TYPE_COLORS.Other;

  return (
    <article className="card-animate group rounded-2xl border border-slate-100 bg-white p-5 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:shadow-card dark:border-slate-700 dark:bg-slate-800">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate text-base font-semibold text-slate-800 dark:text-white">
              {activity.name}
            </h3>
            <span
              className="rounded-full px-2.5 py-0.5 text-xs font-semibold text-white"
              style={{ backgroundColor: color }}
            >
              {activity.type}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{formatDate(activity.date)}</p>
        </div>
        <div className="flex shrink-0 gap-1">
          <button
            type="button"
            onClick={() => onEdit?.(activity)}
            className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-primary dark:hover:bg-slate-700"
            aria-label="Edit activity"
          >
            <FiEdit2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete?.(activity)}
            className="rounded-xl p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-950/40"
            aria-label="Delete activity"
          >
            <FiTrash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Meta icon={FiClock} label="Duration" value={`${activity.duration} min`} />
        <Meta icon={FiZap} label="Calories" value={`${activity.calories} kcal`} />
        <Meta icon={FaWalking} label="Steps" value={activity.steps} />
        <Meta icon={FiNavigation} label="Distance" value={`${activity.distance} km`} />
      </div>

      {activity.notes ? (
        <p className="mt-4 line-clamp-2 rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-600 dark:bg-slate-900/50 dark:text-slate-300">
          {activity.notes}
        </p>
      ) : null}
    </article>
  );
}

function Meta({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-900/40">
      <div className="flex items-center gap-1.5 text-xs text-slate-400">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </div>
      <p className="mt-0.5 text-sm font-semibold text-slate-700 dark:text-slate-200">{value}</p>
    </div>
  );
}
