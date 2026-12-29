const TONE_STYLES = {
  green: 'bg-[#eaf4ee] text-[#064a2b]',
  gold: 'bg-[#ffd75e]/35 text-[#04301c]',
  forest: 'bg-[#04301c]/10 text-[#04301c]',
  red: 'bg-[#fbe8e8] text-[#9b2c2c]',
};

export default function StatCard({ label, value, note, icon: Icon, tone = 'green' }) {
  return (
    <article className="relative flex flex-col justify-between rounded-[13px] border border-[#e3e9e5] bg-white p-5 shadow-[0_2px_4px_rgba(4,48,28,0.025)] transition-colors hover:border-[#c8dad0]">
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-semibold text-[#5b6b62]">{label}</span>
        {Icon && (
          <div
            className={`grid size-10 shrink-0 place-items-center rounded-[10px] ${TONE_STYLES[tone] || TONE_STYLES.green}`}
            aria-hidden="true"
          >
            <Icon size={20} />
          </div>
        )}
      </div>
      <div className="mt-3">
        <strong className="block font-display text-[26px] leading-tight font-extrabold tracking-[-0.02em] text-[#1c2b23] tabular-nums">
          {value}
        </strong>
        {note && <p className="mt-1.5 text-xs text-[#5b6b62]">{note}</p>}
      </div>
    </article>
  );
}
