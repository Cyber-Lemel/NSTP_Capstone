import { GraduationCap } from 'lucide-react';

export default function HeroBanner({
  kicker,
  kickerIcon: KickerIcon = GraduationCap,
  title,
  description,
  sealLabel = 'CLSU NSTP',
  action,
}) {
  return (
    <section className="clsu-hero-gradient relative flex flex-col justify-between gap-5 overflow-hidden rounded-[18px] px-6 py-7 text-white sm:flex-row sm:items-center sm:px-9 sm:py-8">
      <div
        className="pointer-events-none absolute -bottom-28 right-24 size-72 rounded-full border border-white/10"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-2xl">
        {kicker && (
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.09em] text-[#ffd75e] uppercase">
            <KickerIcon size={15} aria-hidden="true" />
            {kicker}
          </span>
        )}
        <h2 className="mt-2.5 font-display text-2xl leading-tight font-extrabold tracking-[-0.025em] text-white sm:text-[28px]">
          {title}
        </h2>
        {description && (
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/85">
            {description}
          </p>
        )}
        {action && <div className="mt-5 flex flex-wrap gap-3">{action}</div>}
      </div>

      <div
        className="relative z-10 hidden size-28 shrink-0 flex-col items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#ffd75e] backdrop-blur-[4px] md:flex"
        aria-hidden="true"
      >
        <GraduationCap size={46} strokeWidth={1.6} />
        <span className="mt-1 font-display text-[10px] font-bold tracking-[0.12em] uppercase">
          {sealLabel}
        </span>
      </div>
    </section>
  );
}
