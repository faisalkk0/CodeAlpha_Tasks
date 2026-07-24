import { clampPercent } from '../utils/helpers';

export default function ProgressCard({
  title,
  current,
  goal,
  unit = '',
  color = '#22c55e',
  showRemaining = true,
}) {
  const percent = clampPercent(current, goal);
  const remaining = Math.max(0, (goal || 0) - (current || 0));
  const done = percent >= 100;

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft transition hover:shadow-card dark:border-slate-700 dark:bg-slate-800">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-1 text-xl font-bold text-slate-800 dark:text-white">
            {current ?? 0}
            <span className="text-sm font-medium text-slate-400">
              {' '}
              / {goal ?? 0} {unit}
            </span>
          </p>
        </div>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
            done
              ? 'bg-primary/15 text-primary'
              : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
          }`}
        >
          {done ? 'Completed' : `${percent}%`}
        </span>
      </div>

      <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{ width: `${percent}%`, backgroundColor: color }}
        />
      </div>

      {showRemaining ? (
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          {done ? 'Goal reached — great work!' : `${remaining} ${unit} remaining`}
        </p>
      ) : null}
    </div>
  );
}

/** Circular progress ring */
export function CircularProgress({
  percent = 0,
  size = 140,
  stroke = 10,
  color = '#22c55e',
  label = 'Goal',
  valueLabel,
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (Math.min(100, Math.max(0, percent)) / 100) * c;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-slate-100 dark:text-slate-700"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-2xl font-bold text-slate-800 dark:text-white">
          {valueLabel ?? `${percent}%`}
        </span>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</span>
      </div>
    </div>
  );
}
