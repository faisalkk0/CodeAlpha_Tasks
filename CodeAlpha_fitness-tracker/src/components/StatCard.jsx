import { Link } from 'react-router-dom';

export default function StatCard({
  title,
  value,
  unit,
  icon: Icon,
  accent = 'bg-primary/10 text-primary',
  delay = 0,
  to,
  onClick,
}) {
  const interactive = Boolean(to || onClick);
  const className = `card-animate group block w-full rounded-2xl border border-slate-100 bg-white p-5 text-left shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-card dark:border-slate-700 dark:bg-slate-800 ${
    interactive ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40' : ''
  }`;
  const style = { animationDelay: `${delay}ms` };

  const content = (
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
        <p className="mt-2 text-2xl font-bold tracking-tight text-slate-800 dark:text-white sm:text-3xl">
          {value}
          {unit ? (
            <span className="ml-1 text-sm font-medium text-slate-400">{unit}</span>
          ) : null}
        </p>
      </div>
      {Icon ? (
        <span
          className={`flex h-11 w-11 items-center  justify-center rounded-2xl transition group-hover:scale-110 ${accent}`}
        >
          <Icon className="h-5 w-5" />
        </span>
      ) : null}
    </div>
  );

  if (to) {
    return (
      <Link to={to} className={className} style={style}>
        {content}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={className} style={style}>
        {content}
      </button>
    );
  }

  return (
    <div className={className} style={style}>
      {content}
    </div>
  );
}
