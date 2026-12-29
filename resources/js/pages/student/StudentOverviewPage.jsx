import { Link } from 'react-router-dom';
import {
  ChevronRight,
  FileBadge,
  FileText,
  Sparkles,
} from 'lucide-react';
import { Card, CardHeader } from '../../components/ui/Card';
import HeroBanner from '../../components/ui/HeroBanner';
import StatusBadge from '../../components/ui/StatusBadge';
import {
  SAMPLE_DOCUMENT_REQUESTS,
  STUDENT_CURRENT_PROFILE,
} from '../../data/mockData';

export default function StudentOverviewPage() {
  const myRequests = SAMPLE_DOCUMENT_REQUESTS.filter(
    (req) => req.studentId === STUDENT_CURRENT_PROFILE.id,
  );

  return (
    <div className="space-y-6">
      <HeroBanner
        kicker="Self-Service Student Records"
        kickerIcon={Sparkles}
        title="Your NSTP documents, without the long lines."
        description="Request your NSTP serial number certification, enrollment verification, or generate official CLSU NSTP certificate previews from one portal."
        sealLabel="CLSU NSTP"
      />

      {/* Student NSTP Record Snapshot */}
      <section
        aria-label="Your NSTP enrollment details"
        className="grid gap-3 rounded-[13px] border border-[#e3e9e5] bg-white p-5 sm:grid-cols-2 xl:grid-cols-4"
      >
        <div>
          <span className="text-xs font-semibold text-[#5b6b62]">Student ID</span>
          <strong className="mt-1 block font-display text-base font-extrabold text-[#1c2b23]">
            {STUDENT_CURRENT_PROFILE.id}
          </strong>
        </div>
        <div>
          <span className="text-xs font-semibold text-[#5b6b62]">NSTP Serial Number</span>
          <strong className="mt-1 block font-display text-base font-extrabold text-[#064a2b]">
            {STUDENT_CURRENT_PROFILE.serialNumber}
          </strong>
        </div>
        <div>
          <span className="text-xs font-semibold text-[#5b6b62]">Component &amp; Section</span>
          <strong className="mt-1 block font-display text-base font-extrabold text-[#1c2b23]">
            {STUDENT_CURRENT_PROFILE.componentCode} · {STUDENT_CURRENT_PROFILE.section}
          </strong>
        </div>
        <div>
          <span className="text-xs font-semibold text-[#5b6b62]">Coordinator</span>
          <strong className="mt-1 block font-display text-base font-extrabold text-[#1c2b23]">
            {STUDENT_CURRENT_PROFILE.adviser}
          </strong>
        </div>
      </section>

      {/* Primary Self-Service Action Cards (Matches Figma Prototype) */}
      <section aria-labelledby="student-services-heading">
        <div className="mb-3.5">
          <h2
            id="student-services-heading"
            className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#1c2b23]"
          >
            What would you like to do?
          </h2>
          <p className="text-xs text-[#5b6b62]">Choose an NSTP service to get started.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Link
            to="/student/document-requests"
            className="group relative flex min-h-56 flex-col justify-between overflow-hidden rounded-2xl border border-[#e3e9e5] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#0a6b3c]/40 hover:shadow-[0_14px_30px_rgba(4,48,28,0.09)]"
          >
            <div className="relative z-10 flex items-start justify-between gap-3">
              <span
                className="grid size-12 place-items-center rounded-[13px] bg-[#eaf4ee] text-[#064a2b]"
                aria-hidden="true"
              >
                <FileText size={26} />
              </span>
              <span className="rounded-full bg-[#ffd75e]/40 px-3 py-1 text-[10px] font-extrabold tracking-[0.04em] text-[#04301c] uppercase">
                NSTP Office Review
              </span>
            </div>

            <div className="relative z-10 mt-5">
              <h3 className="font-display text-lg font-extrabold text-[#1c2b23]">
                Request a Document
              </h3>
              <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#5b6b62]">
                Request your NSTP serial number certification, Certificate of Enrollment, or
                clearance and track approval status.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#04301c]">
                Start a request
                <ChevronRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </div>

            <FileText
              size={112}
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -bottom-5 -rotate-12 text-[#04301c]/[0.045]"
            />
          </Link>

          <Link
            to="/student/certificate-generator"
            className="group relative flex min-h-56 flex-col justify-between overflow-hidden rounded-2xl border border-[#b7d9c4] bg-[#f2faf5] p-6 transition-all hover:-translate-y-0.5 hover:border-[#0a6b3c]/60 hover:shadow-[0_14px_30px_rgba(4,48,28,0.09)]"
          >
            <div className="relative z-10 flex items-start justify-between gap-3">
              <span
                className="grid size-12 place-items-center rounded-[13px] bg-white text-[#064a2b] shadow-xs"
                aria-hidden="true"
              >
                <FileBadge size={26} />
              </span>
              <span className="rounded-full bg-[#ffd75e]/45 px-3 py-1 text-[10px] font-extrabold tracking-[0.04em] text-[#04301c] uppercase">
                Certificate Preview
              </span>
            </div>

            <div className="relative z-10 mt-5">
              <h3 className="font-display text-lg font-extrabold text-[#1c2b23]">
                Certificate Generator
              </h3>
              <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#4b5e54]">
                Preview your official CLSU NSTP Certificate of Completion, Enrollment, or Serial
                Number certificate layout.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#04301c]">
                Open certificate generator
                <ChevronRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </div>

            <FileBadge
              size={112}
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -bottom-5 -rotate-12 text-[#04301c]/[0.055]"
            />
          </Link>
        </div>
      </section>

      {/* Recent Requests Panel */}
      <Card aria-labelledby="student-recent-requests-heading">
        <CardHeader
          titleId="student-recent-requests-heading"
          title="Your Recent Requests"
          description="Track the live workflow status of documents you have requested."
          action={
            <Link
              to="/student/document-requests"
              className="inline-flex min-h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-bold text-[#064a2b] hover:bg-[#eaf4ee]"
            >
              View all <ChevronRight size={15} aria-hidden="true" />
            </Link>
          }
        />

        <div className="divide-y divide-[#e3e9e5] px-5">
          {myRequests.map((req) => (
            <div
              key={req.id}
              className="flex flex-wrap items-center justify-between gap-3 py-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-[#eaf4ee] text-[#064a2b]"
                  aria-hidden="true"
                >
                  <FileText size={18} />
                </span>
                <div className="min-w-0">
                  <strong className="block truncate text-sm font-bold text-[#1c2b23]">
                    {req.documentType}
                  </strong>
                  <span className="mt-0.5 block text-xs text-[#5b6b62]">
                    {req.id} · Submitted {req.submittedAt}
                  </span>
                </div>
              </div>
              <StatusBadge status={req.status} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
