import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  ArrowDownToLine,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock3,
  History,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import DataTable from '../../components/ui/DataTable';
import PageHeader from '../../components/ui/PageHeader';
import SearchFilterBar from '../../components/ui/SearchFilterBar';
import StatCard from '../../components/ui/StatCard';
import StatusBadge from '../../components/ui/StatusBadge';
import { SAMPLE_REQUEST_LOGS } from '../../data/mockData';

export default function RequestLogsPage() {
  const { showToast } = useOutletContext();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredLogs = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return SAMPLE_REQUEST_LOGS.filter((log) => {
      const matchesStatus = statusFilter === 'All' || log.updatedStatus === statusFilter;
      const matchesQuery =
        !trimmed ||
        [log.id, log.requestId, log.studentName, log.studentId, log.documentType, log.handledBy].some(
          (field) => field.toLowerCase().includes(trimmed),
        );
      return matchesStatus && matchesQuery;
    });
  }, [query, statusFilter]);

  const columns = [
    {
      key: 'id',
      label: 'Log ID',
      render: (row) => <code className="font-semibold text-[#1c2b23]">{row.id}</code>,
    },
    {
      key: 'requestId',
      label: 'Request ID',
      render: (row) => (
        <code className="rounded-md bg-[#f7f8f6] px-2 py-0.5 text-xs font-semibold text-[#064a2b]">
          {row.requestId}
        </code>
      ),
    },
    {
      key: 'studentName',
      label: 'Student',
      render: (row) => (
        <div>
          <strong className="block text-sm font-semibold text-[#1c2b23]">{row.studentName}</strong>
          <span className="block text-xs text-[#5b6b62]">{row.studentId}</span>
        </div>
      ),
    },
    { key: 'documentType', label: 'Document Type' },
    {
      key: 'transition',
      label: 'Status Transition',
      render: (row) => (
        <div className="flex items-center gap-1.5">
          <StatusBadge status={row.previousStatus} />
          <ArrowRight size={14} aria-hidden="true" className="text-[#5b6b62]" />
          <StatusBadge status={row.updatedStatus} />
        </div>
      ),
    },
    { key: 'handledBy', label: 'Processed By' },
    { key: 'loggedAt', label: 'Logged At' },
    { key: 'pickedUpAt', label: 'Pickup Recorded' },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        description="Track every document request status transition, processor, and recorded pickup date."
        meta={`${SAMPLE_REQUEST_LOGS.length} sample request log entries`}
        actions={
          <Button
            variant="secondary"
            onClick={() => showToast('Request logs CSV export will connect to backend API.')}
          >
            <ArrowDownToLine size={16} aria-hidden="true" />
            Export Request Logs
          </Button>
        }
      />

      <section aria-label="Request log summary" className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Logged Transitions"
          value={SAMPLE_REQUEST_LOGS.length}
          note="Full request lifecycle events"
          icon={History}
          tone="green"
        />
        <StatCard
          label="Ready & Approved"
          value={
            SAMPLE_REQUEST_LOGS.filter((l) =>
              ['Approved', 'Ready'].includes(l.updatedStatus),
            ).length
          }
          note="Verified office actions"
          icon={Clock3}
          tone="gold"
        />
        <StatCard
          label="Completed Pickups"
          value={SAMPLE_REQUEST_LOGS.filter((l) => l.updatedStatus === 'Finished').length}
          note="Released with timestamp"
          icon={CheckCircle2}
          tone="forest"
        />
      </section>

      <Card>
        <SearchFilterBar
          query={query}
          onQueryChange={setQuery}
          placeholder="Search by Log ID, Request ID, student, or officer..."
          searchLabel="Search request logs"
        >
          <label className="flex min-h-11 items-center gap-2 rounded-[9px] border border-[#d6dfd9] bg-white px-3 text-xs font-semibold text-[#5b6b62]">
            <span className="visually-hidden">Filter by resulting status</span>
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="min-h-10 bg-transparent pr-1 text-sm font-medium text-[#1c2b23] focus:outline-none"
            >
              <option value="All">All Status Changes</option>
              <option value="Processing">Processing</option>
              <option value="Approved">Approved</option>
              <option value="Ready">Ready</option>
              <option value="Finished">Finished</option>
              <option value="Rejected">Rejected</option>
            </select>
          </label>
        </SearchFilterBar>

        <DataTable
          caption="CLSU NSTP Document Request Logs"
          columns={columns}
          rows={filteredLogs}
          rowKey={(row) => row.id}
          emptyIcon={ClipboardList}
          emptyTitle="No matching request logs"
          emptyDescription="Try searching by another Request ID, student name, or status filter."
        />
      </Card>
    </div>
  );
}
