import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  ArrowDownToLine,
  Check,
  Clock3,
  FileText,
  Search,
  X,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import EmptyState from '../../components/ui/EmptyState';
import PageHeader from '../../components/ui/PageHeader';
import SearchFilterBar from '../../components/ui/SearchFilterBar';
import { SAMPLE_ACTIVITY_LOGS } from '../../data/mockData';

const CATEGORIES = ['All', 'Requests', 'Records', 'System'];

const TONE_BADGE = {
  blue: { bg: 'bg-[#eaf4ee] text-[#04301c]', icon: FileText },
  green: { bg: 'bg-[#eaf4ee] text-[#0a6b3c]', icon: Check },
  amber: { bg: 'bg-[#ffd75e]/35 text-[#04301c]', icon: Clock3 },
  red: { bg: 'bg-[#fbe8e8] text-[#9b2c2c]', icon: X },
};

export default function ActivityLogsPage() {
  const { showToast } = useOutletContext();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filteredLogs = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return SAMPLE_ACTIVITY_LOGS.filter((log) => {
      const matchesCategory = category === 'All' || log.category === category;
      const matchesQuery =
        !trimmed ||
        [log.id, log.action, log.detail, log.reference, log.actor, log.time].some((field) =>
          field.toLowerCase().includes(trimmed),
        );
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="space-y-5">
      <PageHeader
        description="Complete audit trail of incoming requests, spreadsheet imports, and administrative actions."
        meta="Structured for faculty and office compliance reviews"
        actions={
          <Button
            variant="secondary"
            onClick={() => showToast('Activity audit export prepared for backend integration.')}
          >
            <ArrowDownToLine size={16} aria-hidden="true" />
            Export Activity Logs
          </Button>
        }
      />

      <Card>
        <div
          role="group"
          aria-label="Filter activity logs by category"
          className="flex flex-wrap items-center gap-1.5 border-b border-[#e3e9e5] px-5 pt-4 pb-3"
        >
          {CATEGORIES.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(item)}
                className={`min-h-10 rounded-lg px-3.5 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[#eaf4ee] text-[#04301c]'
                    : 'text-[#5b6b62] hover:bg-[#f5faf7] hover:text-[#1c2b23]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <SearchFilterBar
          query={query}
          onQueryChange={setQuery}
          placeholder="Search activity action, student, reference ID, or officer..."
          searchLabel="Search activity logs"
        />

        {filteredLogs.length ? (
          <ul className="divide-y divide-[#e3e9e5] px-5" aria-label="System activity timeline">
            {filteredLogs.map((log) => {
              const badge = TONE_BADGE[log.tone] || TONE_BADGE.blue;
              const Icon = badge.icon;

              return (
                <li
                  key={log.id}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-3.5 gap-y-2 py-4 sm:grid-cols-[2.5rem_minmax(0,1fr)_auto] xl:grid-cols-[2.5rem_minmax(0,1fr)_auto_auto]"
                >
                  <div
                    className={`grid size-10 place-items-center rounded-[10px] ${badge.bg}`}
                    aria-hidden="true"
                  >
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <strong className="text-sm font-bold text-[#1c2b23]">{log.action}</strong>
                      <span className="rounded-md bg-[#f4f7f5] px-2 py-0.5 text-[11px] font-semibold text-[#5b6b62]">
                        {log.category}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm break-words text-[#5b6b62]">{log.detail}</p>
                    <span className="mt-1 block text-xs text-[#6f7e75]">By {log.actor}</span>
                  </div>

                  <code className="col-start-2 justify-self-start rounded-md bg-[#f7f8f6] px-2.5 py-1 text-xs font-semibold text-[#064a2b] sm:col-start-auto">
                    {log.reference}
                  </code>

                  <time className="col-start-2 text-xs font-medium text-[#5b6b62] xl:col-start-auto xl:text-right">
                    {log.time}
                  </time>
                </li>
              );
            })}
          </ul>
        ) : (
          <EmptyState
            icon={Search}
            title="No activity found"
            description="Try searching with a different student name, request ID, or category."
          />
        )}
      </Card>
    </div>
  );
}
