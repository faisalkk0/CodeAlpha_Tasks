import { useFitness } from '../context/FitnessContext';
import CaloriesChart from '../components/Charts/CaloriesChart';
import StepsChart from '../components/Charts/StepsChart';
import WorkoutChart from '../components/Charts/WorkoutChart';
import ProgressChart from '../components/Charts/ProgressChart';
import { DashboardSkeleton } from '../components/EmptyState';
import { getWeeklySeries, getTypeDistribution } from '../utils/helpers';

export default function Analytics() {
  const { activities, waterMap, loading } = useFitness();

  if (loading) return <DashboardSkeleton />;

  const weekly = getWeeklySeries(activities, waterMap);
  const distribution = getTypeDistribution(activities);

  const totals = weekly.reduce(
    (acc, d) => ({
      steps: acc.steps + d.steps,
      calories: acc.calories + d.calories,
      minutes: acc.minutes + d.minutes,
    }),
    { steps: 0, calories: 0, minutes: 0 }
  );

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">Insights</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl">
          Weekly Analytics
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Visualize your last 7 days of training progress.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        <Summary label="Weekly Steps" value={totals.steps.toLocaleString()} />
        <Summary label="Weekly Calories" value={totals.calories.toLocaleString()} />
        <Summary label="Weekly Minutes" value={totals.minutes.toLocaleString()} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Steps" subtitle="Line chart · last 7 days">
          <StepsChart data={weekly} />
        </Panel>
        <Panel title="Calories" subtitle="Line chart · burned per day">
          <CaloriesChart data={weekly} />
        </Panel>
        <Panel title="Workout Minutes" subtitle="Bar chart · duration">
          <WorkoutChart data={weekly} mode="bar" />
        </Panel>
        <Panel title="Workout Types" subtitle="Pie chart · distribution">
          <WorkoutChart data={distribution} mode="pie" />
        </Panel>
        <Panel title="Daily Progress" subtitle="Area chart · steps trend" className="lg:col-span-2">
          <ProgressChart data={weekly} dataKey="steps" color="#22c55e" name="Steps" />
        </Panel>
      </div>
    </div>
  );
}

function Summary({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-700 dark:bg-slate-800">
      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-800 dark:text-white">{value}</p>
    </div>
  );
}

function Panel({ title, subtitle, children, className = '' }) {
  return (
    <div
      className={`rounded-2xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-700 dark:bg-slate-800 ${className}`}
    >
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white">{title}</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}
