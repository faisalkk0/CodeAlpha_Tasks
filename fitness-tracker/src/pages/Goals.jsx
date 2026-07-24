import { useEffect, useState } from 'react';
import ProgressCard from '../components/ProgressCard';
import { useFitness } from '../context/FitnessContext';
import { getTodayStats } from '../utils/helpers';

export default function Goals() {
  const { goals, updateGoals, activities, waterMap } = useFitness();
  const [form, setForm] = useState(goals);

  useEffect(() => {
    setForm(goals);
  }, [goals]);

  const today = getTodayStats(activities, waterMap);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value === '' ? '' : Number(value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateGoals({
      steps: Number(form.steps) || 0,
      calories: Number(form.calories) || 0,
      minutes: Number(form.minutes) || 0,
      water: Number(form.water) || 0,
    });
  };

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">Targets</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl">
          Daily Goals
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Set targets and watch your progress update in real time.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <ProgressCard
          title="Steps Goal"
          current={today.steps}
          goal={goals.steps}
          unit="steps"
          color="#3b82f6"
        />
        <ProgressCard
          title="Calories Goal"
          current={today.calories}
          goal={goals.calories}
          unit="kcal"
          color="#f97316"
        />
        <ProgressCard
          title="Workout Minutes Goal"
          current={today.minutes}
          goal={goals.minutes}
          unit="min"
          color="#22c55e"
        />
        <ProgressCard
          title="Water Goal"
          current={today.water}
          goal={goals.water}
          unit="glasses"
          color="#06b6d4"
        />
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft sm:p-8 dark:border-slate-700 dark:bg-slate-800"
      >
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Edit Goals</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Daily Steps Goal
            </span>
            <input
              type="number"
              name="steps"
              min="0"
              value={form.steps}
              onChange={handleChange}
              className="input"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Calories Goal
            </span>
            <input
              type="number"
              name="calories"
              min="0"
              value={form.calories}
              onChange={handleChange}
              className="input"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Workout Minutes Goal
            </span>
            <input
              type="number"
              name="minutes"
              min="0"
              value={form.minutes}
              onChange={handleChange}
              className="input"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Water Goal (glasses)
            </span>
            <input
              type="number"
              name="water"
              min="0"
              value={form.water}
              onChange={handleChange}
              className="input"
            />
          </label>
        </div>
        <button type="submit" className="btn-primary mt-6">
          Save Goals
        </button>
      </form>
    </div>
  );
}
