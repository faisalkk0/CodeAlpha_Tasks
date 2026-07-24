import { useRef, useState } from 'react';
import { FiDownload, FiUpload, FiTrash2, FiMoon, FiSun } from 'react-icons/fi';
import ConfirmModal from '../components/ConfirmModal';
import { useFitness } from '../context/FitnessContext';
import { useTheme } from '../context/ThemeContext';

export default function Settings() {
  const { resetAllData, exportData, importData } = useFitness();
  const { theme, setTheme, isDark } = useTheme();
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef(null);

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fitness-tracker-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        importData(data);
      } catch {
        alert('Invalid JSON file. Please select a valid backup.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">Preferences</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl">
          Settings
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Theme, data export/import, and reset options.
        </p>
      </header>

      {/* Theme */}
      <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-700 dark:bg-slate-800 sm:p-6">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Theme</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Preference is saved to LocalStorage.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setTheme('light')}
            className={`flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-medium transition ${
              theme === 'light'
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            <FiSun className="h-4 w-4" />
            Light
          </button>
          <button
            type="button"
            onClick={() => setTheme('dark')}
            className={`flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-medium transition ${
              theme === 'dark'
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            <FiMoon className="h-4 w-4" />
            Dark
          </button>
        </div>
        <p className="mt-3 text-xs text-slate-400">Current: {isDark ? 'Dark' : 'Light'} mode</p>
      </section>

      {/* Data */}
      <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-700 dark:bg-slate-800 sm:p-6">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Data Management</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Export a backup JSON or restore from a previous export.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" onClick={handleExport} className="btn-primary">
            <FiDownload className="h-4 w-4" />
            Export JSON
          </button>
          <button type="button" onClick={() => fileRef.current?.click()} className="btn-ghost">
            <FiUpload className="h-4 w-4" />
            Import JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={handleImport}
          />
        </div>
      </section>

      {/* Reset */}
      <section className="rounded-2xl border border-red-100 bg-white p-5 shadow-soft dark:border-red-900/40 dark:bg-slate-800 sm:p-6">
        <h2 className="text-lg font-semibold text-red-600 dark:text-red-400">Danger Zone</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Reset removes all activities, goals, profile, and water logs from this device.
        </p>
        <button
          type="button"
          onClick={() => setConfirmReset(true)}
          className="btn-danger mt-4"
        >
          <FiTrash2 className="h-4 w-4" />
          Reset All Data
        </button>
      </section>

      <ConfirmModal
        open={confirmReset}
        title="Reset all data?"
        message="This will permanently delete activities, goals, profile, and water history stored in LocalStorage."
        confirmLabel="Reset Everything"
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          resetAllData();
          setConfirmReset(false);
        }}
      />
    </div>
  );
}
