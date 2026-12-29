import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { ArrowDownToLine, Check, FileCheck2 } from 'lucide-react';
import AvatarBadge from '../../components/ui/AvatarBadge';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import DataTable from '../../components/ui/DataTable';
import PageHeader from '../../components/ui/PageHeader';
import SearchFilterBar from '../../components/ui/SearchFilterBar';
import StatusBadge from '../../components/ui/StatusBadge';
import { SAMPLE_DOCUMENT_REQUESTS } from '../../data/mockData';

const STATUS_TABS = ['All', 'Processing', 'Approved', 'Ready', 'Finished', 'Rejected'];

const NEXT_STEP = {
  Processing: { next: 'Approved', label: 'Approve' },
  Approved: { next: 'Ready', label: 'Mark Ready' },
  Ready: { next: 'Finished', label: 'Record Pickup' },
};

export default function DocumentRequestsPage() {
  const { showToast } = useOutletContext();
  const [requests, setRequests] = useState(SAMPLE_DOCUMENT_REQUESTS);
  const [statusFilter, setStatusFilter] = useState('All');
  const [query, setQuery] = useState('');

  const processingCount = requests.filter((r) => r.status === 'Processing').length;

  const filteredRequests = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return requests.filter((req) => {
      const matchesTab = statusFilter === 'All' || req.status === statusFilter;
      const matchesQuery =
        !trimmed ||
        [req.id, req.studentId, req.studentName, req.documentType, req.purpose].some((field) =>
          field.toLowerCase().includes(trimmed),
        );
      return matchesTab && matchesQuery;
    });
  }, [requests, statusFilter, query]);

  const handleAdvanceStatus = (id) => {
    setRequests((current) =>
      current.map((req) => {
        if (req.id !== id) return req;
        const step = NEXT_STEP[req.status];
        if (!step) return req;
        const now = new Intl.DateTimeFormat('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date());

        showToast(`${id} updated to ${step.next} (preview state).`);
        return {
          ...req,
          status: step.next,
          pickedUpAt: step.next === 'Finished' ? now : req.pickedUpAt,
        };
      }),
    );
  };

  const columns = [
    {
      key: 'id',
      label: 'Request ID',
      render: (row) => <code className="font-semibold text-[#1c2b23]">{row.id}</code>,
    },
    {
      key: 'studentName',
      label: 'Student',
      render: (row, index) => (
        <div className="flex items-center gap-2.5">
          <AvatarBadge initials={row.initials} index={index} size="sm" />
          <div>
            <strong className="block text-sm font-semibold text-[#1c2b23]">{row.studentName}</strong>
            <span className="block text-xs text-[#5b6b62]">
              {row.studentId} · {row.component}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: 'documentType',
      label: 'Document & Purpose',
      render: (row) => (
        <div>
          <strong className="block text-sm font-semibold text-[#1c2b23]">{row.documentType}</strong>
          <span className="block text-xs text-[#5b6b62]">{row.purpose}</span>
        </div>
      ),
    },
    { key: 'submittedAt', label: 'Submitted' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'action',
      label: 'Action / Pickup',
      render: (row) => {
        const step = NEXT_STEP[row.status];
        if (step) {
          return (
            <Button
              variant="subtle"
              size="sm"
              onClick={() => handleAdvanceStatus(row.id)}
              aria-label={`${step.label} for ${row.id}`}
            >
              <Check size={14} aria-hidden="true" />
              {step.label}
            </Button>
          );
        }
        return (
          <span className="text-xs font-medium text-[#5b6b62]">
            {row.pickedUpAt || '—'}
          </span>
        );
      },
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        description="Review, approve, prepare, and record pickups for student NSTP document requests."
        meta={`${processingCount} request${processingCount === 1 ? '' : 's'} currently awaiting approval`}
        actions={
          <Button
            variant="secondary"
            onClick={() => showToast('Export report button ready for backend CSV/PDF endpoint.')}
          >
            <ArrowDownToLine size={16} aria-hidden="true" />
            Export Report
          </Button>
        }
      />

      <Card>
        {/* Status Filter Tabs */}
        <div
          role="group"
          aria-label="Filter document requests by status"
          className="flex flex-wrap items-center gap-1.5 border-b border-[#e3e9e5] px-5 pt-4 pb-3"
        >
          {STATUS_TABS.map((tab) => {
            const active = statusFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                aria-pressed={active}
                onClick={() => setStatusFilter(tab)}
                className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-3.5 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[#eaf4ee] text-[#04301c]'
                    : 'text-[#5b6b62] hover:bg-[#f5faf7] hover:text-[#1c2b23]'
                }`}
              >
                <span>{tab}</span>
                {tab === 'Processing' && processingCount > 0 && (
                  <span className="grid min-w-5 h-5 place-items-center rounded-md bg-[#ffd75e] px-1 text-[10px] font-extrabold text-[#04301c]">
                    {processingCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <SearchFilterBar
          query={query}
          onQueryChange={setQuery}
          placeholder="Search by Request ID, student name, ID, or document..."
          searchLabel="Search document requests"
        />

        <DataTable
          caption="CLSU NSTP Document Requests Queue"
          columns={columns}
          rows={filteredRequests}
          rowKey={(row) => row.id}
          emptyIcon={FileCheck2}
          emptyTitle="No requests in this view"
          emptyDescription="Document requests matching the selected status or search term will appear here."
        />
      </Card>
    </div>
  );
}
