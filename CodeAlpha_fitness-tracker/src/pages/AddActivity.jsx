import { useNavigate } from 'react-router-dom';
import WorkoutForm from '../components/WorkoutForm';
import { useFitness } from '../context/FitnessContext';

export default function AddActivity() {
  const { addActivity } = useFitness();
  const navigate = useNavigate();

  const handleSubmit = (form) => {
    addActivity(form);
    navigate('/');
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">Log Workout</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl">
          Add Activity
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Record your exercise details. Everything saves instantly to this device.
        </p>
      </header>

      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft sm:p-8 dark:border-slate-700 dark:bg-slate-800">
        <WorkoutForm onSubmit={handleSubmit} submitLabel="Save Activity" />
      </div>
    </div>
  );
}
