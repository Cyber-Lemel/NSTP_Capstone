const AVATAR_TONES = [
  'bg-[#0a6b3c]/12 text-[#04301c]',
  'bg-[#ffd75e]/35 text-[#04301c]',
  'bg-[#f2b705]/20 text-[#04301c]',
  'bg-[#04301c]/12 text-[#04301c]',
];

export default function AvatarBadge({ initials, index = 0, size = 'md' }) {
  const tone = AVATAR_TONES[index % AVATAR_TONES.length];
  const sizeClass = size === 'sm' ? 'size-8 text-[11px]' : 'size-9 text-xs';

  return (
    <span
      className={`grid shrink-0 place-items-center rounded-[10px] font-bold ${sizeClass} ${tone}`}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}
