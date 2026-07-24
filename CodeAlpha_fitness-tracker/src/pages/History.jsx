import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';
import ActivityCard from '../components/ActivityCard';
import WorkoutForm from '../components/WorkoutForm';
import ConfirmModal from '../components/ConfirmModal';
import Modal from '../components/Modal';
import EmptyState from '../components/EmptyState';
import { useFitness } from '../context/FitnessContext';
import { EXERCISE_TYPES, filterActivities } from '../utils/helpers';

export default function History() {
  const { activities, updateActivity, deleteActivity, loading } = useFitness();
  const [search, setSearch] = useState('');
  const [type, setType] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sort, setSort] = useState('newest');
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const filtered = useMemo(
    () => filterActivities(activities, { search, type, dateFrom, dateTo, sort }),
    [activities, search, type, dateFrom, dateTo, sort]
  );

  const handleUpdate = (form) => {
    updateActivity(editing.id, form);
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">History</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl">
          Activity History
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Search, filter, and manage all logged workouts.
        </p>
      </header>

      {/* Filters */}
      <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-soft dark:border-slate-700 dark:bg-slate-800 sm:p-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="relative lg:col-span-2">
            <FiSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or notes..."
              className="input !pl-10"
            />
          </div>
          <select value={type} onChange={(e) => setType(e.target.value)} className="input">
            <option value="All">All Types</option>
            {EXERCISE_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="input"
            title="From date"
          />
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="input"
            title="To date"
          />
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="input max-w-xs">
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="calories">Highest Calories</option>
            <option value="duration">Longest Duration</option>
          </select>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {filtered.length} result{filtered.length === 1 ? '' : 's'}
          </p>
        </div>
      </div>

      {/* Desktop table + mobile cards */}
      {!loading && filtered.length === 0 ? (
        <EmptyState
          title="No activities found"
          description="Try adjusting filters or log a new workout."
          action={
            <Link to="/add-activity" className="btn-primary">
              Add Activity
            </Link>
          }
        />
      ) : (
        <>
          <div className="hidden overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-soft dark:border-slate-700 dark:bg-slate-800 md:block">
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wider text-slate-500 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Name</th>
                    <th className="px-4 py-3 font-semibold">Type</th>
                    <th className="px-4 py-3 font-semibold">Date</th>
                    <th className="px-4 py-3 font-semibold">Duration</th>
                    <th className="px-4 py-3 font-semibold">Calories</th>
                    <th className="px-4 py-3 font-semibold">Steps</th>
                    <th className="px-4 py-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((a) => (
                    <tr
                      key={a.id}
                      className="border-b border-slate-50 transition hover:bg-slate-50/80 dark:border-slate-800 dark:hover:bg-slate-900/40"
                    >
                      <td className="px-4 py-3 font-medium text-slate-800 dark:text-white">{a.name}</td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{a.type}</td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{a.date}</td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{a.duration} min</td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{a.calories}</td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{a.steps}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setEditing(a)}
                            className="text-xs font-semibold text-primary hover:underline"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleting(a)}
                            className="text-xs font-semibold text-red-500 hover:underline"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-4 md:hidden">
            {filtered.map((a) => (
              <ActivityCard
                key={a.id}
                activity={a}
                onEdit={setEditing}
                onDelete={setDeleting}
              />
            ))}
          </div>
        </>
      )}

      {/* Edit modal — portaled to body so it stays fixed on screen */}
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
