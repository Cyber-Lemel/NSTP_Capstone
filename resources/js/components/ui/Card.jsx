export function Card({ children, className = '', as: Tag = 'section', ...props }) {
  return (
    <Tag
      className={`overflow-hidden rounded-[13px] border border-[#e3e9e5] bg-white shadow-[0_2px_4px_rgba(4,48,28,0.025)] ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function CardHeader({ title, description, action, titleId, className = '' }) {
  return (
    <div
      className={`flex flex-wrap items-start justify-between gap-3 border-b border-[#e3e9e5] px-5 py-4 ${className}`}
    >
      <div className="min-w-0">
        <h2
          id={titleId}
          className="font-display text-[15px] font-bold tracking-[-0.015em] text-[#1c2b23]"
        >
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-xs leading-relaxed text-[#5b6b62]">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
