import { useEffect } from 'react';
import { createPortal } from 'react-dom';

/**
 * Viewport-fixed overlay rendered on document.body
 * so parent transforms/animations never break position:fixed.
 */
export default function Modal({ open, onClose, children, className = 'max-w-md' }) {
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        className={`relative max-h-[min(90vh,900px)] w-full overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-card animate-fade-in dark:border-slate-700 dark:bg-slate-800 ${className}`}
      >
        {children}
      </div>
    </div>,
    document.body
  );
}
