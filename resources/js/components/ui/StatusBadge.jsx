const STATUS_MAP = {
  active: 'bg-[#eaf4ee] text-[#064a2b] border-[#cde3d5]',
  approved: 'bg-[#eaf4ee] text-[#064a2b] border-[#cde3d5]',
  accepted: 'bg-[#eaf4ee] text-[#064a2b] border-[#cde3d5]',
  ready: 'bg-[#dff3ea] text-[#04301c] border-[#b7dcc9]',
  finished: 'bg-[#eaf4ee] text-[#064a2b] border-[#cde3d5]',
  completed: 'bg-[#eaf4ee] text-[#064a2b] border-[#cde3d5]',
  processing: 'bg-[#fff3cd] text-[#624200] border-[#f5dc8b]',
  pending: 'bg-[#fff3cd] text-[#624200] border-[#f5dc8b]',
  'awaiting acceptance': 'bg-[#fff3cd] text-[#624200] border-[#f5dc8b]',
  submitted: 'bg-[#edf2f7] text-[#334155] border-[#d5dde7]',
  rejected: 'bg-[#fbe8e8] text-[#9b2c2c] border-[#f3c6c6]',
  inactive: 'bg-[#fbe8e8] text-[#9b2c2c] border-[#f3c6c6]',
};

export default function StatusBadge({ status }) {
  const key = String(status || '').trim().toLowerCase();
  const classes = STATUS_MAP[key] || 'bg-[#edf2f0] text-[#3a4a42] border-[#d8e1dc]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold whitespace-nowrap ${classes}`}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  );
}
