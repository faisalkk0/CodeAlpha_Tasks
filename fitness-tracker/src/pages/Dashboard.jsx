import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiZap,
  FiClock,
  FiDroplet,
  FiPlus,
  FiMinus,
} from 'react-icons/fi';
import { FaWalking } from 'react-icons/fa';
import { useFitness } from '../context/FitnessContext';
import StatCard from '../components/StatCard';
import ProgressCard, { CircularProgress } from '../components/ProgressCard';
import ActivityCard from '../components/ActivityCard';
import WorkoutForm from '../components/WorkoutForm';
import ConfirmModal from '../components/ConfirmModal';
import Modal from '../components/Modal';
import CaloriesChart from '../components/Charts/CaloriesChart';
import WorkoutChart from '../components/Charts/WorkoutChart';
import ProgressChart from '../components/Charts/ProgressChart';
import EmptyState, { DashboardSkeleton } from '../components/EmptyState';
import {
  getTodayStats,
  getWeeklySeries,
  getTypeDistribution,
  getGoalCompletion,
  clampPercent,
  toDateKey,
} from '../utils/helpers';

export default function Dashboard() {
  const {
    activities,
    goals,
    waterMap,
    loading,
    addWater,
    setWater,
    updateActivity,
    deleteActivity,
  } = useFitness();
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  if (loading) return <DashboardSkeleton />;

  const today = getTodayStats(activities, waterMap);
  const weekly = getWeeklySeries(activities, waterMap);
  const distribution = getTypeDistribution(activities);
  const completion = getGoalCompletion(today, goals);
  const todayKey = toDateKey();

  const scrollToWater = () => {
    document.getElementById('water-intake')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleUpdate = (form) => {
    updateActivity(editing.id, form);
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Overview</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl">
            Today&apos;s Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Track steps, calories, workouts, and hydration at a glance.
          </p>
        </div>
        <Link to="/add-activity" className="btn-primary">
          <FiPlus className="h-4 w-4" />
          Log Activity
        </Link>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Today's Steps"
          value={today.steps.toLocaleString()}
          icon={FaWalking}
          accent="bg-blue-50 text-blue-500 dark:bg-blue-950/40"
          delay={0}
          to="/goals"
        />
        <StatCard
          title="Calories Burned"
          value={today.calories.toLocaleString()}
          unit="kcal"
          icon={FiZap}
          accent="bg-orange-50 text-orange-500 dark:bg-orange-950/40"
          delay={60}
          to="/analytics"
        />
        <StatCard
          title="Workout Minutes"
          value={today.minutes}
          unit="min"
          icon={FiClock}
          accent="bg-primary/10 text-primary"
          delay={120}
          to="/history"
        />
        <StatCard
          title="Water Intake"
          value={today.water}
          unit="glasses"
          icon={FiDroplet}
          accent="bg-cyan-50 text-cyan-500 dark:bg-cyan-950/40"
          delay={180}
          onClick={scrollToWater}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-100 bg-white p-6 shadow-soft dark:border-slate-700 dark:bg-slate-800">
          <CircularProgress
            percent={completion}
            label="Daily Goals"
            valueLabel={`${completion}%`}
            size={160}
          />
          <p className="mt-4 text-center text-sm text-slate-500 dark:text-slate-400">
            Overall daily goal completion
          </p>
        </div>

        <div className="space-y-4 lg:col-span-2">
          <ProgressCard
            title="Steps Progress"
            current={today.steps}
            goal={goals.steps}
            unit="steps"
            color="#3b82f6"
          />
          <ProgressCard
            title="Calories Progress"
            current={today.calories}
            goal={goals.calories}
            unit="kcal"
            color="#f97316"
          />
          <ProgressCard
            title="Workout Minutes"
            current={today.minutes}
            goal={goals.minutes}
            unit="min"
            color="#22c55e"
          />
        </div>
      </div>

      <div
        id="water-intake"
        className="scroll-mt-24 rounded-2xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-700 dark:bg-slate-800"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Water Intake</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {today.water} / {goals.water} glasses · {clampPercent(today.water, goals.water)}%
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setWater(Math.max(0, today.water - 1), todayKey)}
              className="btn-ghost !p-2.5"
              aria-label="Decrease water"
            >
              <FiMinus className="h-4 w-4" />
            </button>
            <span className="min-w-[3rem] text-center text-2xl font-bold text-primary">
              {today.water}
            </span>
            <button
              type="button"
              onClick={() => addWater(1)}
              className="btn-primary !px-3"
              aria-label="Increase water"
            >
              <FiPlus className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
          <div
            className="h-full rounded-full bg-cyan-500 transition-all duration-500"
            style={{ width: `${clampPercent(today.water, goals.water)}%` }}
          />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <ChartPanel title="Weekly Activity" subtitle="Steps this week">
          <ProgressChart data={weekly} dataKey="steps" color="#3b82f6" name="Steps" />
        </ChartPanel>
        <ChartPanel title="Calories Chart" subtitle="Burned this week">
          <CaloriesChart data={weekly} />
        </ChartPanel>
        <ChartPanel title="Workout Minutes" subtitle="Duration by day">
          <WorkoutChart data={weekly} mode="bar" />
        </ChartPanel>
        <ChartPanel title="Workout Distribution" subtitle="By exercise type">
          <WorkoutChart data={distribution} mode="pie" />
        </ChartPanel>
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
            Active Workouts Today
          </h2>
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {today.count} logged
          </span>
        </div>
        {today.activities.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {today.activities.map((a) => (
              <ActivityCard
                key={a.id}
                activity={a}
                onEdit={setEditing}
                onDelete={setDeleting}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No workouts today"
            description="Log your first activity to see it here."
            action={
              <Link to="/add-activity" className="btn-primary">
                Add Activity
              </Link>
            }
          />
        )}
      </section>

      <Modal open={!!editing} onClose={() => setEditing(null)} className="max-w-2xl">
        <h2 className="mb-4 text-xl font-bold text-slate-800 dark:text-white">Edit Activity</h2>
        <WorkoutForm
          initialValues={editing}
          onSubmit={handleUpdate}
          onCancel={() => setEditing(null)}
          submitLabel="Update Activity"
        />
      </Modal>

      <ConfirmModal
        open={!!deleting}
        title="Delete activity?"
        message={`Remove "${deleting?.name}" from your history? This cannot be undone.`}
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          deleteActivity(deleting.id);
          setDeleting(null);
        }}
      />
    </div>
  );
}

function ChartPanel({ title, subtitle, children }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-700 dark:bg-slate-800">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white">{title}</h2>
        {subtitle ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
        ) : null}
      </div>
      {children}
    </div>
  );
}
