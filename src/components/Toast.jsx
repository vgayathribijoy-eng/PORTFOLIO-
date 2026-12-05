import { useEffect } from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => onDismiss(), 5200);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const styles = {
    success: {
      border: 'border-emerald-500/35',
      icon: <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />,
    },
    error: {
      border: 'border-rose-500/35',
      icon: <AlertCircle className="h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />,
    },
    info: {
      border: 'border-cyan-500/35',
      icon: <Info className="h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />,
    },
  };

  const active = styles[toast.type] || styles.info;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-4 z-50 w-[calc(100%-2rem)] max-w-md sm:right-6 sm:bottom-6"
    >
      <div
        className={`flex items-start gap-3 rounded-2xl border bg-[#0b1224]/95 p-4 shadow-2xl shadow-black/70 backdrop-blur-xl ${active.border}`}
      >
        {active.icon}
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-white">{toast.title}</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">{toast.message}</p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="rounded-lg p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
