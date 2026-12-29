import { Link } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  Users,
} from 'lucide-react';
import AvatarBadge from '../../components/ui/AvatarBadge';
import { Card, CardHeader } from '../../components/ui/Card';
import HeroBanner from '../../components/ui/HeroBanner';
import StatCard from '../../components/ui/StatCard';
import StatusBadge from '../../components/ui/StatusBadge';
import { ROLE_CONFIG } from '../../config/navigation';
import { FACULTY_ASSIGNED_STUDENTS } from '../../data/mockData';

const HANDLED_SECTIONS = [
  {
    section: 'CWTS-2A',
    schedule: 'Saturday · 08:00 AM – 11:00 AM',
    cluster: 'College of Engineering & Agriculture',
    enrolled: 3,
  },
  {
    section: 'CWTS-2B',
    schedule: 'Saturday · 01:00 PM – 04:00 PM',
    cluster: 'College of Business & Education',
    enrolled: 2,
  },
];

export default function FacultyOverviewPage() {
  const user = ROLE_CONFIG.faculty.user;
  const totalAssigned = FACULTY_ASSIGNED_STUDENTS.length;
  const pendingCount = FACULTY_ASSIGNED_STUDENTS.filter(
    (s) => s.acceptanceStatus === 'Awaiting Acceptance',
  ).length;
  const acceptedCount = FACULTY_ASSIGNED_STUDENTS.filter(
    (s) => s.acceptanceStatus === 'Accepted',
  ).length;
  const gradedCount = FACULTY_ASSIGNED_STUDENTS.filter((s) => Boolean(s.grade)).length;

  return (
    <div className="space-y-6">
      <HeroBanner
        kicker="CLSU NSTP Faculty Workspace"
        kickerIcon={BookOpen}
        title={`Welcome back, ${user.name}`}
        description="Review students assigned to your CWTS sections, confirm assignment acceptance, and monitor completion progress for the current semester."
        sealLabel="Faculty"
        action={
          <Link
            to="/faculty/assigned-students"
            className="inline-flex min-h-11 items-center gap-2 rounded-[9px] bg-[#ffd75e] px-4 text-sm font-extrabold text-[#04301c] transition-colors hover:bg-[#f7c93e]"
          >
            Open Assigned Students
            <ChevronRight size={17} aria-hidden="true" />
          </Link>
        }
      />

      <section aria-label="Faculty summary metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Assigned Students"
          value={totalAssigned}
          note="Active roster for AY 2025–2026"
          icon={Users}
          tone="green"
        />
        <StatCard
          label="Awaiting Acceptance"
          value={pendingCount}
          note="Pending faculty confirmation"
          icon={Clock3}
          tone="gold"
        />
        <StatCard
          label="Accepted Students"
          value={acceptedCount}
          note="Ready for grading & attendance"
          icon={CheckCircle2}
          tone="forest"
        />
        <StatCard
          label="Grades Submitted"
          value={gradedCount}
          note="Recorded for current term"
          icon={ClipboardCheck}
          tone="green"
        />
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Card aria-labelledby="faculty-recent-roster-heading">
          <CardHeader
            titleId="faculty-recent-roster-heading"
            title="Recently Assigned Students"
            description="Quick view of students in your NSTP-CWTS roster"
            action={
              <Link
                to="/faculty/assigned-students"
                className="inline-flex min-h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-bold text-[#064a2b] hover:bg-[#eaf4ee]"
              >
                Manage roster <ChevronRight size={15} aria-hidden="true" />
              </Link>
            }
          />
          <div className="divide-y divide-[#e3e9e5]">
            {FACULTY_ASSIGNED_STUDENTS.map((student, index) => (
              <div
                key={student.studentId}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <AvatarBadge initials={student.initials} index={index} />
                  <div className="min-w-0">
                    <strong className="block truncate text-sm font-bold text-[#1c2b23]">
                      {student.name}
                    </strong>
                    <span className="block truncate text-xs text-[#5b6b62]">
                      {student.studentId} · {student.program} · {student.section}
                    </span>
                  </div>
                </div>
                <StatusBadge status={student.acceptanceStatus} />
              </div>
            ))}
          </div>
        </Card>

        <Card aria-labelledby="faculty-sections-heading">
          <CardHeader
            titleId="faculty-sections-heading"
            title="Handled NSTP Sections"
            description="2nd Semester · Academic Year 2025–2026"
          />
          <div className="space-y-3 p-5">
            {HANDLED_SECTIONS.map((item) => (
              <div
                key={item.section}
                className="rounded-xl border border-[#e3e9e5] bg-[#f7f8f6] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <strong className="font-display text-sm font-extrabold text-[#04301c]">
                    {item.section}
                  </strong>
                  <span className="rounded-full bg-[#eaf4ee] px-2.5 py-0.5 text-xs font-bold text-[#064a2b]">
                    {item.enrolled} sample students
                  </span>
                </div>
                <p className="mt-1.5 text-xs font-medium text-[#1c2b23]">{item.cluster}</p>
                <p className="mt-0.5 text-xs text-[#5b6b62]">{item.schedule}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
