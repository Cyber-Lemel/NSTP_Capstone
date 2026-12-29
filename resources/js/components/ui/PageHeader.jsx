export default function PageHeader({ description, meta, actions }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="min-w-0">
        {description && <p className="text-sm text-[#5b6b62]">{description}</p>}
        {meta && <p className="mt-1 text-xs font-medium text-[#5b6b62]">{meta}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </div>
  );
}
