import { Search } from 'lucide-react';

export default function EmptyState({
  icon: Icon = Search,
  title = 'Nothing to display',
  description = 'Items matching your selection will appear here.',
}) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center px-6 py-10 text-center">
      <div
        className="mb-3 grid size-12 place-items-center rounded-xl bg-[#eaf4ee] text-[#064a2b]"
        aria-hidden="true"
      >
        <Icon size={22} />
      </div>
      <strong className="font-display text-sm font-bold text-[#1c2b23]">{title}</strong>
      <p className="mt-1 max-w-sm text-xs text-[#5b6b62]">{description}</p>
    </div>
  );
}
