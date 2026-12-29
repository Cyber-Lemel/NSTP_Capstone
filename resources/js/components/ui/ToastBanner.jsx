import { CheckCircle2, X } from 'lucide-react';

export default function ToastBanner({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-toast fixed right-5 bottom-5 z-50 flex min-h-12 max-w-md items-center gap-2.5 rounded-xl border border-[#0a6b3c]/25 bg-[#f4fbf6] px-4 py-2.5 text-sm font-semibold text-[#04301c] shadow-[0_12px_30px_rgba(4,48,28,0.16)]"
    >
      <CheckCircle2 size={18} className="shrink-0 text-[#0a6b3c]" aria-hidden="true" />
      <span className="min-w-0 flex-1">{message}</span>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="grid size-7 shrink-0 place-items-center rounded-md text-[#5b6b62] hover:bg-[#eaf4ee] hover:text-[#04301c]"
        >
          <X size={15} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
