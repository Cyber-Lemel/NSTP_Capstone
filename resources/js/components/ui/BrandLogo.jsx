import { GraduationCap } from 'lucide-react';

export default function BrandLogo({ variant = 'sidebar', compact = false }) {
  const isLight = variant === 'light';

  return (
    <div className="flex items-center gap-3">
      <div
        className="clsu-brand-emblem grid size-10 shrink-0 place-items-center rounded-[11px] text-[#04301c]"
        aria-hidden="true"
      >
        <GraduationCap size={22} strokeWidth={2.2} />
      </div>
      <div className="min-w-0">
        <strong
          className={`block font-display text-[16px] leading-tight tracking-[-0.02em] ${
            isLight ? 'text-[#04301c]' : 'text-white'
          }`}
        >
          CLSU NSTP
        </strong>
        {!compact && (
          <span
            className={`mt-0.5 block text-[10px] font-bold tracking-[0.11em] uppercase ${
              isLight ? 'text-[#5b6b62]' : 'text-white/60'
            }`}
          >
            Info &amp; Document System
          </span>
        )}
      </div>
    </div>
  );
}
