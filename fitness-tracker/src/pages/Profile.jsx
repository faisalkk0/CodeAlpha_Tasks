import { useEffect, useState } from 'react';
import { useFitness } from '../context/FitnessContext';
import { calculateBMI, getAverageBodyMetrics } from '../utils/helpers';

export default function Profile() {
  const { profile, updateProfile } = useFitness();
  const [form, setForm] = useState(profile);
  const [avgHint, setAvgHint] = useState(null);
  const { bmi, category, color } = calculateBMI(form.weight, form.height);

  useEffect(() => {
    setForm(profile);
    if (profile?.age) {
      setAvgHint(getAverageBodyMetrics(profile.age, profile.gender));
    }
  }, [profile]);

  const applyAverages = (age, gender) => {
    const avg = getAverageBodyMetrics(age, gender);
    setAvgHint(avg);
    if (!avg) return;
    setForm((prev) => ({
      ...prev,
      age: age === '' ? '' : Number(age),
      gender,
      weight: avg.weight,
      height: avg.height,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'age') {
      const ageVal = value === '' ? '' : Number(value);
      applyAverages(ageVal, form.gender || 'Male');
      return;
    }

    if (name === 'gender') {
      if (form.age) {
        applyAverages(form.age, value);
      } else {
        setForm((prev) => ({ ...prev, gender: value }));
      }
      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: name === 'name' ? value : value === '' ? '' : Number(value),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({
      name: form.name?.trim() || 'User',
      weight: Number(form.weight) || 0,
      height: Number(form.height) || 0,
      age: Number(form.age) || 0,
      gender: form.gender || 'Other',
    });
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">You</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl">
          Profile
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Personal details and BMI calculator.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 text-center shadow-soft dark:border-slate-700 dark:bg-slate-800 sm:col-span-1">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15 text-2xl font-bold text-primary">
            {(form.name || 'U').charAt(0).toUpperCase()}
          </span>
          <p className="mt-3 font-semibold text-slate-800 dark:text-white">{form.name || 'User'}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {form.age ? `${form.age} yrs` : '—'} · {form.gender || '—'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-700 dark:bg-slate-800 sm:col-span-2">
          <h2 className="text-lg font-semibold text-slate-800 dark:text-white">BMI Calculator</h2>
          <div className="mt-4 flex flex-wrap items-end gap-6">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Your BMI</p>
              <p className="text-4xl font-bold text-slate-800 dark:text-white">{bmi ?? '—'}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Category</p>
              <p className={`text-xl font-semibold ${color}`}>{category}</p>
            </div>
          </div>
          {avgHint ? (
            <div className="mt-4 rounded-xl bg-primary/10 px-3 py-2 text-sm text-slate-700 dark:text-slate-200">
              Average for age {form.age}
              {form.gender ? ` (${form.gender})` : ''}:{' '}
              <span className="font-semibold text-primary">{avgHint.weight} kg</span>
              {' · '}
              <span className="font-semibold text-primary">{avgHint.height} cm</span>
            </div>
          ) : null}
          <p className="mt-4 text-xs text-slate-400">
            BMI = weight (kg) / height (m)² · Underweight &lt; 18.5 · Normal 18.5–24.9 · Overweight
            25–29.9 · Obese ≥ 30
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft sm:p-8 dark:border-slate-700 dark:bg-slate-800"
      >
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Edit Profile</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Enter your age to auto-fill average weight and height. You can still edit them manually.
        </p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <label className="block sm:col-span-2">
            <span className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              User Name
            </span>
            <input name="name" value={form.name || ''} onChange={handleChange} className="input" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Age
            </span>
            <input
              type="number"
              name="age"
              min="1"
              max="120"
              value={form.age ?? ''}
              onChange={handleChange}
              className="input"
              placeholder="e.g. 28"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Gender
            </span>
            <select name="gender" value={form.gender || 'Other'} onChange={handleChange} className="input">
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Weight (kg)
            </span>
            <input
              type="number"
              name="weight"
              min="0"
              step="0.1"
              value={form.weight ?? ''}
              onChange={handleChange}
              className="input"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Height (cm)
            </span>
            <input
              type="number"
              name="height"
              min="0"
              value={form.height ?? ''}
              onChange={handleChange}
              className="input"
            />
          </label>
        </div>
        <button type="submit" className="btn-primary mt-6">
          Save Profile
        </button>
      </form>
    </div>
  );
}
