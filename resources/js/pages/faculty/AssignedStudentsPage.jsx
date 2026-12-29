import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Check, ClipboardCheck, Clock3, Plus, Users, X } from 'lucide-react';
import AvatarBadge from '../../components/ui/AvatarBadge';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import EmptyState from '../../components/ui/EmptyState';
import PageHeader from '../../components/ui/PageHeader';
import SearchFilterBar from '../../components/ui/SearchFilterBar';
import StatCard from '../../components/ui/StatCard';
import StatusBadge from '../../components/ui/StatusBadge';
import { FACULTY_ASSIGNED_STUDENTS } from '../../data/mockData';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'pending', label: 'Awaiting Acceptance' },
  { id: 'accepted', label: 'Accepted' },
];

export default function AssignedStudentsPage() {
  const { showToast } = useOutletContext();
  const [roster, setRoster] = useState(FACULTY_ASSIGNED_STUDENTS);
  const [filter, setFilter] = useState('all');
  const [sectionFilter, setSectionFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [openGradeFor, setOpenGradeFor] = useState(null);

  const pendingCount = roster.filter((s) => s.acceptanceStatus === 'Awaiting Acceptance').length;
  const gradedCount = roster.filter((s) => Boolean(s.grade)).length;

  const visibleStudents = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return roster.filter((student) => {
      const matchesFilter =
        filter === 'all' ||
        (filter === 'pending'
          ? student.acceptanceStatus === 'Awaiting Acceptance'
          : student.acceptanceStatus === 'Accepted');
      const matchesSection = sectionFilter === 'All' || student.section === sectionFilter;
      const matchesQuery =
        !trimmed ||
        [student.name, student.studentId, student.serialNumber, student.program, student.section].some(
          (field) => field.toLowerCase().includes(trimmed),
        );
      return matchesFilter && matchesSection && matchesQuery;
    });
  }, [roster, filter, sectionFilter, query]);

  const handleAcceptStudent = (studentId, name) => {
    setRoster((current) =>
      current.map((item) =>
        item.studentId === studentId ? { ...item, acceptanceStatus: 'Accepted' } : item,
      ),
    );
    showToast(`Accepted assignment for ${name} (frontend preview).`);
  };

  const handleGradeSubmit = (event, studentId, name) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const course = String(formData.get('course') || '').trim();
    const term = String(formData.get('term') || '').trim();
    const score = String(formData.get('score') || '').trim();

    if (!course || !term || !score) return;

    setRoster((current) =>
      current.map((item) =>
        item.studentId === studentId ? { ...item, grade: { course, term, score } } : item,
      ),
    );
    setOpenGradeFor(null);
    showToast(`Grade preview recorded for ${name}.`);
  };

  return (
    <div className="space-y-5">
      <PageHeader
        description="Review students assigned to your NSTP-CWTS classes, accept pending assignments, and manage grade submissions."
        meta="Dr. Elena M. Cruz · 2nd Semester, AY 2025–2026"
      />

      <section aria-label="Assigned student metrics" className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="My Assignments"
          value={roster.length}
          note="Total assigned NSTP students"
          icon={Users}
          tone="green"
        />
        <StatCard
          label="Awaiting Acceptance"
          value={pendingCount}
          note="Requires faculty confirmation"
          icon={Clock3}
          tone="gold"
        />
        <StatCard
          label="Grades Submitted"
          value={gradedCount}
          note="Recorded in preview roster"
          icon={ClipboardCheck}
          tone="forest"
        />
      </section>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e3e9e5] px-5 pt-4 pb-3">
          <div role="group" aria-label="Filter assigned students" className="flex flex-wrap gap-1.5">
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(item.id)}
                  className={`min-h-10 rounded-lg border px-3.5 text-xs font-bold transition-colors ${
                    active
                      ? 'border-[#064a2b] bg-[#eaf4ee] text-[#04301c]'
                      : 'border-[#e3e9e5] bg-white text-[#5b6b62] hover:bg-[#f5faf7]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <label className="flex min-h-10 items-center gap-2 rounded-lg border border-[#d6dfd9] bg-white px-3 text-xs font-semibold text-[#5b6b62]">
            <span className="visually-hidden">Filter by NSTP section</span>
            <select
              value={sectionFilter}
              onChange={(event) => setSectionFilter(event.target.value)}
              className="min-h-9 bg-transparent text-sm font-medium text-[#1c2b23] focus:outline-none"
            >
              <option value="All">All Sections</option>
              <option value="CWTS-2A">CWTS-2A</option>
              <option value="CWTS-2B">CWTS-2B</option>
            </select>
          </label>
        </div>

        <SearchFilterBar
          query={query}
          onQueryChange={setQuery}
          placeholder="Search assigned student by name, ID, serial number, or program..."
          searchLabel="Search assigned students"
        />

        {visibleStudents.length ? (
          <div className="divide-y divide-[#e3e9e5]">
            {visibleStudents.map((student, index) => {
              const isAccepted = student.acceptanceStatus === 'Accepted';
              const isGradeFormOpen = openGradeFor === student.studentId;

              return (
                <article key={student.studentId} className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex min-w-0 items-start gap-3">
                      <AvatarBadge initials={student.initials} index={index} />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="font-display text-base font-bold text-[#1c2b23]">
                            {student.name}
                          </h2>
                          <StatusBadge status={student.acceptanceStatus} />
                        </div>
                        <p className="mt-1 text-xs text-[#5b6b62]">
                          {student.studentId} · {student.serialNumber} · {student.program} ({student.yearLevel})
                        </p>
                        <p className="mt-0.5 text-xs text-[#5b6b62]">
                          Section: <strong className="text-[#1c2b23]">{student.section}</strong> ·
                          Attendance: <strong className="text-[#064a2b]">{student.attendanceRate}</strong> ·
                          Assigned {student.assignedAt}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      {isAccepted ? (
                        <Button
                          variant="secondary"
                          size="sm"
                          aria-expanded={isGradeFormOpen}
                          onClick={() =>
                            setOpenGradeFor(isGradeFormOpen ? null : student.studentId)
                          }
                        >
                          {isGradeFormOpen ? (
                            <>
                              <X size={15} aria-hidden="true" />
                              Close Grade Form
                            </>
                          ) : (
                            <>
                              <Plus size={15} aria-hidden="true" />
                              {student.grade ? 'Update Grade' : 'Submit Grade'}
                            </>
                          )}
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          onClick={() => handleAcceptStudent(student.studentId, student.name)}
                        >
                          <Check size={15} aria-hidden="true" />
                          Accept Assignment
                        </Button>
                      )}
                    </div>
                  </div>

                  {isAccepted && isGradeFormOpen && (
                    <form
                      onSubmit={(event) => handleGradeSubmit(event, student.studentId, student.name)}
                      className="mt-4 grid gap-3 rounded-xl border border-[#e3e9e5] bg-[#f5faf7] p-4 md:grid-cols-3"
                    >
                      <div>
                        <label
                          htmlFor={`course-${student.studentId}`}
                          className="mb-1 block text-xs font-bold text-[#1c2b23]"
                        >
                          NSTP Course
                        </label>
                        <input
                          id={`course-${student.studentId}`}
                          name="course"
                          type="text"
                          required
                          defaultValue={student.grade?.course || 'NSTP 102 — CWTS 2'}
                          className="min-h-11 w-full rounded-lg border border-[#cfd9d3] bg-white px-3 text-sm"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`term-${student.studentId}`}
                          className="mb-1 block text-xs font-bold text-[#1c2b23]"
                        >
                          Semester / Term
                        </label>
                        <input
                          id={`term-${student.studentId}`}
                          name="term"
                          type="text"
                          required
                          defaultValue={student.grade?.term || 'AY 2025-2026, Sem 2'}
                          className="min-h-11 w-full rounded-lg border border-[#cfd9d3] bg-white px-3 text-sm"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`score-${student.studentId}`}
                          className="mb-1 block text-xs font-bold text-[#1c2b23]"
                        >
                          Grade / Rating
                        </label>
                        <input
                          id={`score-${student.studentId}`}
                          name="score"
                          type="text"
                          required
                          defaultValue={student.grade?.score || ''}
                          placeholder="e.g. 1.25 (95%)"
                          className="min-h-11 w-full rounded-lg border border-[#cfd9d3] bg-white px-3 text-sm"
                        />
                      </div>

                      <div className="flex justify-end gap-2 md:col-span-3">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => setOpenGradeFor(null)}
                        >
                          Cancel
                        </Button>
                        <Button type="submit" size="sm">
                          Save Grade Preview
                        </Button>
                      </div>
                    </form>
                  )}

                  {student.grade && (
                    <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#e3e9e5] bg-[#fafcfb] px-4 py-2.5 text-xs">
                      <div>
                        <strong className="text-[#1c2b23]">{student.grade.course}</strong>
                        <span className="ml-2 text-[#5b6b62]">{student.grade.term}</span>
                      </div>
                      <span className="rounded-md bg-[#eaf4ee] px-2.5 py-1 font-bold text-[#064a2b]">
                        {student.grade.score}
                      </span>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <EmptyState
            icon={Users}
            title="No assigned students in this view"
            description="Try selecting a different acceptance filter, section, or search keyword."
          />
        )}
      </Card>
    </div>
  );
}
