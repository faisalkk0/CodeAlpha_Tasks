import { FiAlertTriangle } from 'react-icons/fi';
import Modal from './Modal';

export default function ConfirmModal({
  open,
  title = 'Are you sure?',
  message = 'This action cannot be undone.',
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
  danger = true,
}) {
  return (
    <Modal open={open} onClose={onCancel} className="max-w-md">
      <div className="flex gap-4">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
            danger ? 'bg-red-50 text-red-500 dark:bg-red-950/40' : 'bg-primary/10 text-primary'
          }`}
        >
          <FiAlertTriangle className="h-5 w-5" />
        </span>
        <div>
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white">{title}</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{message}</p>
        </div>
      </div>
      <div className="mt-6 flex justify-end gap-3">
        <button type="button" onClick={onCancel} className="btn-ghost">
          {cancelLabel}
        </button>
        <button type="button" onClick={onConfirm} className={danger ? 'btn-danger' : 'btn-primary'}>
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
