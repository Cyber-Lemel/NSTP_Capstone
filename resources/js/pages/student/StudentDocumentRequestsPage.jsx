import { useMemo, useRef, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { FileText, ShieldCheck } from 'lucide-react';
import Button from '../../components/ui/Button';
import { Card, CardHeader } from '../../components/ui/Card';
import DataTable from '../../components/ui/DataTable';
import PageHeader from '../../components/ui/PageHeader';
import StatusBadge from '../../components/ui/StatusBadge';
import {
  DOCUMENT_TYPE_OPTIONS,
  SAMPLE_DOCUMENT_REQUESTS,
  STUDENT_CURRENT_PROFILE,
} from '../../data/mockData';

const STATUS_TABS = ['All', 'Processing', 'Approved', 'Ready', 'Finished'];

export default function StudentDocumentRequestsPage() {
  const { showToast } = useOutletContext();
  const [requests, setRequests] = useState(() =>
    SAMPLE_DOCUMENT_REQUESTS.filter((r) => r.studentId === STUDENT_CURRENT_PROFILE.id),
  );
  const [statusFilter, setStatusFilter] = useState('All');
  const [documentType, setDocumentType] = useState(DOCUMENT_TYPE_OPTIONS[0]);
  const [semester, setSemester] = useState('2nd Semester, AY 2025-2026');
  const [purpose, setPurpose] = useState('');
  const [purposeError, setPurposeError] = useState('');
  const purposeRef = useRef(null);

  const filteredRequests = useMemo(() => {
    return requests.filter((req) => statusFilter === 'All' || req.status === statusFilter);
  }, [requests, statusFilter]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedPurpose = purpose.trim();
    if (!trimmedPurpose) {
      setPurposeError('Please briefly state the purpose of your document request.');
      purposeRef.current?.focus();
      return;
    }

    const nextNumber = 1050 + requests.length;
    const now = new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());

    const newEntry = {
      id: `REQ-${nextNumber}`,
      studentId: STUDENT_CURRENT_PROFILE.id,
      studentName: STUDENT_CURRENT_PROFILE.name,
      initials: STUDENT_CURRENT_PROFILE.initials,
      component: STUDENT_CURRENT_PROFILE.componentCode,
      documentType,
      purpose: trimmedPurpose,
      submittedAt: now,
      pickedUpAt: null,
      status: 'Processing',
    };

    setRequests((prev) => [newEntry, ...prev]);
    setPurpose('');
    setPurposeError('');
    setStatusFilter('All');
    showToast(`Document request ${newEntry.id} added to preview queue.`);
  };

  const columns = [
    {
      key: 'id',
      label: 'Request ID',
      render: (row) => <code className="font-semibold text-[#1c2b23]">{row.id}</code>,
    },
    {
      key: 'documentType',
      label: 'Document Type',
      render: (row) => (
        <strong className="font-semibold text-[#1c2b23]">{row.documentType}</strong>
      ),
    },
    { key: 'purpose', label: 'Purpose' },
    { key: 'submittedAt', label: 'Submitted' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'pickedUpAt',
      label: 'Pickup Details',
      render: (row) => (
        <span className="text-xs text-[#5b6b62]">
          {row.pickedUpAt || (row.status === 'Ready' ? 'Ready at CLSU NSTP Office' : 'Pending')}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        description="Submit new CLSU NSTP document requests and monitor approval and pickup readiness."
        meta={`Logged in as ${STUDENT_CURRENT_PROFILE.name} (${STUDENT_CURRENT_PROFILE.id} · ${STUDENT_CURRENT_PROFILE.serialNumber})`}
      />

      {/* New Request Form */}
      <Card aria-labelledby="new-request-heading">
        <CardHeader
          titleId="new-request-heading"
          title="Request an Official NSTP Document"
          description="Select the document you need and specify its purpose for office verification."
        />

        <form onSubmit={handleSubmit} noValidate className="space-y-4 p-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label
                htmlFor="student-doc-type"
                className="mb-1.5 block text-xs font-bold text-[#3a4a42]"
              >
                Document Type
              </label>
              <select
                id="student-doc-type"
                name="documentType"
                value={documentType}
                onChange={(event) => setDocumentType(event.target.value)}
                className="min-h-11 w-full rounded-[9px] border border-[#cfd9d3] bg-white px-3 text-sm text-[#1c2b23]"
              >
                {DOCUMENT_TYPE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="student-doc-semester"
                className="mb-1.5 block text-xs font-bold text-[#3a4a42]"
              >
                Academic Term Reference
              </label>
              <select
                id="student-doc-semester"
                name="semester"
                value={semester}
                onChange={(event) => setSemester(event.target.value)}
                className="min-h-11 w-full rounded-[9px] border border-[#cfd9d3] bg-white px-3 text-sm text-[#1c2b23]"
              >
                <option value="2nd Semester, AY 2025-2026">2nd Semester, AY 2025–2026</option>
                <option value="1st Semester, AY 2025-2026">1st Semester, AY 2025–2026</option>
                <option value="2nd Semester, AY 2024-2025">2nd Semester, AY 2024–2025</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="student-doc-purpose"
              className="mb-1.5 block text-xs font-bold text-[#3a4a42]"
            >
              Purpose of Request <span aria-hidden="true" className="text-[#b91c1c]">*</span>
            </label>
            <textarea
              ref={purposeRef}
              id="student-doc-purpose"
              name="purpose"
              rows={3}
              required
              value={purpose}
              onChange={(event) => {
                setPurpose(event.target.value);
                if (purposeError) setPurposeError('');
              }}
              aria-invalid={Boolean(purposeError)}
              aria-describedby={purposeError ? 'purpose-error' : undefined}
              placeholder="e.g. Scholarship application, graduation clearance, transfer credentials"
              className={`w-full rounded-[9px] border bg-white p-3 text-sm text-[#1c2b23] placeholder:text-[#86968d] ${
                purposeError ? 'border-[#b91c1c] bg-[#fffafa]' : 'border-[#cfd9d3]'
              }`}
            />
            {purposeError && (
              <p id="purpose-error" role="alert" className="mt-1 text-xs font-medium text-[#b91c1c]">
                {purposeError}
              </p>
            )}
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-[#0a6b3c]/20 bg-[#f4faf6] p-3.5 text-xs">
            <ShieldCheck size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#064a2b]" />
            <p className="leading-relaxed text-[#465a4f]">
              <strong className="font-bold text-[#04301c]">Office Verification Notice:</strong> New
              requests start in <em>Processing</em> status. Wait for the status to change to{' '}
              <em>Ready</em> before visiting the CLSU NSTP Office for pickup.
            </p>
          </div>

          <div className="flex justify-end">
            <Button type="submit">
              <FileText size={16} aria-hidden="true" />
              Submit Request
            </Button>
          </div>
        </form>
      </Card>

      {/* Request History Table */}
      <Card aria-labelledby="my-requests-table-heading">
        <CardHeader
          titleId="my-requests-table-heading"
          title="My Document Requests"
          description="Overview of all your submitted CLSU NSTP document requests"
        />

        <div
          role="group"
          aria-label="Filter your document requests"
          className="flex flex-wrap items-center gap-1.5 border-b border-[#e3e9e5] px-5 py-3"
        >
          {STATUS_TABS.map((tab) => {
            const active = statusFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                aria-pressed={active}
                onClick={() => setStatusFilter(tab)}
                className={`min-h-10 rounded-lg px-3.5 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[#eaf4ee] text-[#04301c]'
                    : 'text-[#5b6b62] hover:bg-[#f5faf7] hover:text-[#1c2b23]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <DataTable
          caption="My CLSU NSTP Document Requests"
          columns={columns}
          rows={filteredRequests}
          rowKey={(row) => row.id}
          emptyIcon={FileText}
          emptyTitle="No requests in this status"
          emptyDescription="Use the form above to submit a new document request."
        />
      </Card>
    </div>
  );
}
