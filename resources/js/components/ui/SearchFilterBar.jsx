import { Search, X } from 'lucide-react';

export default function SearchFilterBar({
  query,
  onQueryChange,
  placeholder = 'Search records...',
  searchLabel = 'Search',
  children,
}) {
  return (
    <search className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e3e9e5] px-5 py-4">
      <div className="relative flex min-h-11 min-w-0 flex-1 basis-64 items-center gap-2.5 rounded-[9px] border border-[#d6dfd9] bg-white px-3.5 text-[#5b6b62] focus-within:border-[#0a6b3c] focus-within:ring-3 focus-within:ring-[#0a6b3c]/10 sm:max-w-md">
        <Search size={17} aria-hidden="true" className="shrink-0" />
        <label className="visually-hidden" htmlFor={`search-${searchLabel.toLowerCase().replace(/\s+/g, '-')}`}>
          {searchLabel}
        </label>
        <input
          id={`search-${searchLabel.toLowerCase().replace(/\s+/g, '-')}`}
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={placeholder}
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent text-sm text-[#1c2b23] placeholder:text-[#7e8e85] focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label="Clear search"
            className="grid size-7 shrink-0 place-items-center rounded-md text-[#5b6b62] hover:bg-[#eaf4ee] hover:text-[#04301c]"
          >
            <X size={15} aria-hidden="true" />
          </button>
        )}
      </div>

      {children && (
        <div className="flex flex-wrap items-center gap-2.5">{children}</div>
      )}
    </search>
  );
}
