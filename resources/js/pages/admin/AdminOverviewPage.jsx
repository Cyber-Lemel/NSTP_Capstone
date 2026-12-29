import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Clock3,
  FileCheck2,
  FileClock,
  GraduationCap,
  Users,
} from 'lucide-react';
import AvatarBadge from '../../components/ui/AvatarBadge';
import { Card, CardHeader } from '../../components/ui/Card';
import DataTable from '../../components/ui/DataTable';
import HeroBanner from '../../components/ui/HeroBanner';
import StatCard from '../../components/ui/StatCard';
import StatusBadge from '../../components/ui/StatusBadge';
import { ROLE_CONFIG } from '../../config/navigation';
import {
  SAMPLE_DOCUMENT_REQUESTS,
  SAMPLE_STUDENTS,
  WEEKLY_REQUEST_ACTIVITY,
} from '../../data/mockData';

const WORKFLOW_SUMMARY = [
  { status: 'Processing', description: 'Awaiting administrator or coordinator verification' },
  { status: 'Approved', description: 'Verified and queued for document preparation' },
  { status: 'Ready', description: 'Printed, signed, and ready for student pickup' },
  { status: 'Finished', description: 'Released and pickup timestamp recorded' },
];

export default function AdminOverviewPage() {
  const countByStatus = (status) =>
    SAMPLE_DOCUMENT_REQUESTS.filter((item) => item.status === status).length;

  const maxWeeklyCount = Math.max(...WEEKLY_REQUEST_ACTIVITY.map((d) => d.count), 1);
  const totalWeeklyRequests = WEEKLY_REQUEST_ACTIVITY.reduce((sum, d) => sum + d.count, 0);

  const quickLinks = ROLE_CONFIG.admin.navItems.filter((item) => item.to !== '/admin');

  const recentColumns = [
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
            <span className="block text-xs text-[#5b6b62]">{row.studentId}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'documentType',
      label: 'Document',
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
  ];

  return (
    <div className="space-y-6">
      <HeroBanner
        kicker="CLSU NSTP Administration"
        kickerIcon={GraduationCap}
        title="Manage CLSU NSTP records and document services"
        description="Monitor enrolled CWTS, ROTC, and LTS students, oversee Excel masterlist imports, process document requests, and review institutional logs."
        sealLabel="NSTP Office"
      />

      {/* KPI Metrics Grid */}
      <section aria-label="Key NSTP metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total NSTP Students"
          value={SAMPLE_STUDENTS.length.toLocaleString()}
          note="Active & completed directory records"
          icon={Users}
          tone="green"
        />
        <StatCard
          label="Processing Requests"
          value={countByStatus('Processing')}
          note="Awaiting verification & approval"
          icon={FileClock}
          tone="gold"
        />
        <StatCard
          label="Ready for Pickup"
          value={countByStatus('Ready')}
          note="Prepared at the NSTP office"
          icon={Clock3}
          tone="forest"
        />
        <StatCard
          label="Completed Releases"
          value={countByStatus('Finished')}
          note="Claimed and logged with timestamp"
          icon={FileCheck2}
          tone="green"
        />
      </section>

      {/* Activity Chart & Request Workflow Status */}
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <Card aria-labelledby="weekly-activity-heading">
          <CardHeader
            titleId="weekly-activity-heading"
            title="Weekly Document Request Activity"
            description="Sample incoming document and certificate requests over the last 7 days"
            action={
              <span className="inline-flex min-h-9 items-center rounded-lg border border-[#e3e9e5] bg-[#f7f8f6] px-3 text-xs font-semibold text-[#5b6b62]">
                Last 7 days
              </span>
            }
          />
          <div className="p-5">
            <div className="flex h-48 items-end gap-3 border-b border-[#e3e9e5] pb-3 sm:gap-5">
              {WEEKLY_REQUEST_ACTIVITY.map((item) => {
                const heightPct = Math.max(12, Math.round((item.count / maxWeeklyCount) * 100));
                return (
                  <div
                    key={item.day}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                    title={`${item.day}: ${item.count} requests`}
                  >
                    <span className="text-[11px] font-bold text-[#5b6b62] tabular-nums">
                      {item.count}
                    </span>
                    <div className="flex w-full max-w-8 flex-1 items-end">
                      <div
                        className={`w-full rounded-t-[6px] transition-all ${
                          item.highlight
                            ? 'bg-gradient-to-b from-[#ffd75e] to-[#f2b705] shadow-[0_6px_12px_rgba(242,183,5,0.28)]'
                            : 'bg-[#f2b705]/35'
                        }`}
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-[#5b6b62]">{item.day}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap gap-6 text-xs">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-[#0a6b3c]" aria-hidden="true" />
                <strong className="font-display text-sm text-[#1c2b23] tabular-nums">
                  {totalWeeklyRequests}
                </strong>
                <span className="text-[#5b6b62]">Total weekly requests</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-[#f2b705]" aria-hidden="true" />
                <strong className="font-display text-sm text-[#1c2b23] tabular-nums">
                  {countByStatus('Processing') + countByStatus('Approved') + countByStatus('Ready')}
                </strong>
                <span className="text-[#5b6b62]">Currently in workflow</span>
              </div>
            </div>
          </div>
        </Card>

        <Card aria-labelledby="workflow-status-heading">
          <CardHeader
            titleId="workflow-status-heading"
            title="Request Queue Breakdown"
            description="Current volume across document processing stages"
          />
          <div className="divide-y divide-[#e3e9e5] px-5">
            {WORKFLOW_SUMMARY.map((item) => (
              <div key={item.status} className="flex items-center justify-between gap-4 py-3.5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <StatusBadge status={item.status} />
                  </div>
                  <p className="mt-1 text-xs text-[#5b6b62]">{item.description}</p>
                </div>
                <strong className="font-display text-xl font-extrabold text-[#1c2b23] tabular-nums">
                  {countByStatus(item.status)}
                </strong>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Workspace Shortcuts */}
      <section aria-labelledby="workspace-shortcuts-heading">
        <div className="mb-3">
          <h2
            id="workspace-shortcuts-heading"
            className="font-display text-base font-bold text-[#1c2b23]"
          >
            Quick Workspace Navigation
          </h2>
          <p className="text-xs text-[#5b6b62]">
            Jump directly to core CLSU NSTP administrative modules.
          </p>
        </div>
        <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="group flex min-h-24 items-center gap-4 rounded-[13px] border border-[#e3e9e5] bg-white p-4 shadow-[0_2px_4px_rgba(4,48,28,0.025)] transition-all hover:border-[#0a6b3c] hover:shadow-[0_8px_20px_rgba(4,48,28,0.06)]"
              >
                <span
                  className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#eaf4ee] text-[#064a2b] transition-colors group-hover:bg-[#04301c] group-hover:text-[#ffd75e]"
                  aria-hidden="true"
                >
                  <Icon size={20} />
                </span>
                <span className="min-w-0 flex-1">
                  <strong className="block font-display text-sm font-bold text-[#1c2b23]">
                    {item.label}
                  </strong>
                  <span className="mt-0.5 block text-xs leading-relaxed text-[#5b6b62]">
                    {item.description}
                  </span>
                </span>
                <ChevronRight
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-[#064a2b] transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Recent Requests Preview */}
      <Card aria-labelledby="recent-requests-heading">
        <CardHeader
          titleId="recent-requests-heading"
          title="Recent Document Requests"
          description="Latest incoming certificate and serial number requests"
          action={
            <Link
              to="/admin/document-requests"
              className="inline-flex min-h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-bold text-[#064a2b] hover:bg-[#eaf4ee]"
            >
              View all <ChevronRight size={15} aria-hidden="true" />
            </Link>
          }
        />
        <DataTable
          caption="Recent CLSU NSTP document requests"
          columns={recentColumns}
          rows={SAMPLE_DOCUMENT_REQUESTS.slice(0, 5)}
          rowKey={(row) => row.id}
        />
      </Card>
    </div>
  );
}
