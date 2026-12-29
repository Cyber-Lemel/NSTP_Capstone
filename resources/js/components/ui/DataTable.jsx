import { useId } from 'react';
import EmptyState from './EmptyState';

export default function DataTable({
  caption,
  columns,
  rows,
  rowKey,
  emptyTitle = 'No matching records',
  emptyDescription = 'Try adjusting your search or filter criteria.',
  emptyIcon,
}) {
  const captionId = useId();

  if (!rows.length) {
    return (
      <EmptyState
        icon={emptyIcon}
        title={emptyTitle}
        description={emptyDescription}
      />
    );
  }

  return (
    <div
      tabIndex={0}
      role="region"
      aria-labelledby={captionId}
      className="table-scroll-region"
    >
      <table>
        <caption id={captionId} className="visually-hidden">
          {caption}
        </caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={`border-b border-[#e3e9e5] bg-[#eaf4ee] px-4 py-3 text-left text-[11px] font-bold tracking-[0.05em] whitespace-nowrap text-[#3b5245] uppercase first:pl-5 last:pr-5 ${column.headerClassName || ''}`}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#e3e9e5]">
          {rows.map((row, rowIndex) => (
            <tr
              key={rowKey ? rowKey(row, rowIndex) : rowIndex}
              className="transition-colors hover:bg-[#f7fbf8]"
            >
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={`px-4 py-3.5 text-sm whitespace-nowrap text-[#3b4b42] first:pl-5 last:pr-5 ${column.cellClassName || ''}`}
                >
                  {column.render ? column.render(row, rowIndex) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
