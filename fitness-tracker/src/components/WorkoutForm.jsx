import { useEffect, useState } from 'react';
import { EXERCISE_TYPES, toDateKey, validateWorkout } from '../utils/helpers';

const emptyForm = {
  name: '',
  type: 'Running',
  duration: '',
  calories: '',
  steps: '',
  distance: '',
  notes: '',
  date: toDateKey(),
};

export default function WorkoutForm({
  initialValues,
  onSubmit,
  submitLabel = 'Save Activity',
  onCancel,
}) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialValues) {
      setForm({
        name: initialValues.name || '',
        type: initialValues.type || 'Running',
        duration: initialValues.duration ?? '',
        calories: initialValues.calories ?? '',
        steps: initialValues.steps ?? '',
        distance: initialValues.distance ?? '',
        notes: initialValues.notes || '',
        date: initialValues.date || toDateKey(),
      });
    } else {
      setForm({ ...emptyForm, date: toDateKey() });
    }
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validateWorkout(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    onSubmit?.(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Exercise Name" error={errors.name}>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Morning Run"
            className="input"
          />
        </Field>

        <Field label="Exercise Type" error={errors.type}>
          <select name="type" value={form.type} onChange={handleChange} className="input">
            {EXERCISE_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Duration (minutes)" error={errors.duration}>
          <input
            type="number"
            name="duration"
            min="0"
            value={form.duration}
            onChange={handleChange}
            placeholder="30"
            className="input"
          />
        </Field>

        <Field label="Calories Burned" error={errors.calories}>
          <input
            type="number"
            name="calories"
            min="0"
            value={form.calories}
            onChange={handleChange}
            placeholder="250"
            className="input"
          />
        </Field>

        <Field label="Steps" error={errors.steps}>
          <input
            type="number"
            name="steps"
            min="0"
            value={form.steps}
            onChange={handleChange}
            placeholder="3000"
            className="input"
          />
        </Field>

        <Field label="Distance (km)" error={errors.distance}>
          <input
            type="number"
            name="distance"
            min="0"
            step="0.1"
            value={form.distance}
            onChange={handleChange}
            placeholder="5.0"
            className="input"
          />
        </Field>

        <Field label="Date" error={errors.date} className="sm:col-span-2">
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="input"
          />
        </Field>

        <Field label="Notes" className="sm:col-span-2">
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            rows={3}
            placeholder="How did it feel?"
            className="input resize-none"
          />
        </Field>
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <button type="submit" className="btn-primary">
          {submitLabel}
        </button>
        {onCancel ? (
          <button type="button" onClick={onCancel} className="btn-ghost">
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}

function Field({ label, error, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </span>
      {children}
      {error ? <span className="mt-1 block text-xs text-red-500">{error}</span> : null}
    </label>
  );
}
