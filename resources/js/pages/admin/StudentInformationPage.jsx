import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  FileSpreadsheet,
  Filter,
  Plus,
  Search,
  X,
} from 'lucide-react';
import AvatarBadge from '../../components/ui/AvatarBadge';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import DataTable from '../../components/ui/DataTable';
import PageHeader from '../../components/ui/PageHeader';
import SearchFilterBar from '../../components/ui/SearchFilterBar';
import StatusBadge from '../../components/ui/StatusBadge';
import { SAMPLE_STUDENTS } from '../../data/mockData';

export default function StudentInformationPage() {
  const { showToast } = useOutletContext();
  const [query, setQuery] = useState('');
  const [componentFilter, setComponentFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const detailDialogRef = useRef(null);
  const addDialogRef = useRef(null);

  useEffect(() => {
    const dialog = detailDialogRef.current;
    if (!dialog) return;
    if (selectedStudent && !dialog.open) dialog.showModal();
    if (!selectedStudent && dialog.open) dialog.close();
  }, [selectedStudent]);

  useEffect(() => {
    const dialog = addDialogRef.current;
    if (!dialog) return;
    if (showAddModal && !dialog.open) dialog.showModal();
    if (!showAddModal && dialog.open) dialog.close();
  }, [showAddModal]);

  const filteredStudents = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return SAMPLE_STUDENTS.filter((student) => {
      const matchesQuery =
        !trimmed ||
        [
          student.id,
          student.serialNumber,
          student.name,
          student.email,
          student.program,
          student.section,
        ].some((field) => field.toLowerCase().includes(trimmed));

      const matchesComponent =
        componentFilter === 'All' || student.component === componentFilter;
      const matchesStatus = statusFilter === 'All' || student.status === statusFilter;

      return matchesQuery && matchesComponent && matchesStatus;
    });
  }, [query, componentFilter, statusFilter]);

  const columns = [
    {
      key: 'name',
      label: 'Student',
      render: (row, index) => (
        <div className="flex items-center gap-3">
          <AvatarBadge initials={row.initials} index={index} />
          <div>
            <strong className="block text-sm font-semibold text-[#1c2b23]">{row.name}</strong>
            <span className="block text-xs text-[#5b6b62]">{row.email}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'id',
      label: 'Student ID',
      render: (row) => <code className="font-semibold text-[#1c2b23]">{row.id}</code>,
    },
    {
      key: 'serialNumber',
      label: 'NSTP Serial No.',
      render: (row) => (
        <code className="rounded-md bg-[#f7f8f6] px-2 py-0.5 text-xs font-semibold text-[#064a2b]">
          {row.serialNumber}
        </code>
      ),
    },
    {
      key: 'program',
      label: 'Program & Year',
      render: (row) => (
        <div>
          <span className="block font-medium text-[#1c2b23]">{row.program}</span>
          <span className="block text-xs text-[#5b6b62]">{row.yearLevel}</span>
        </div>
      ),
    },
    {
      key: 'component',
      label: 'Component',
      render: (row) => (
        <span className="inline-flex items-center rounded-md border border-[#e3e9e5] bg-[#f7f8f6] px-2 py-0.5 text-xs font-bold text-[#04301c]">
          {row.component} · {row.section}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'actions',
      label: 'Details',
      render: (row) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setSelectedStudent(row)}
          aria-label={`View profile for ${row.name}`}
        >
          <Eye size={15} aria-hidden="true" />
          View
        </Button>
      ),
    },
  ];

  const handleAddStudentSubmit = (event) => {
    event.preventDefault();
    setShowAddModal(false);
    showToast('Add Student form submitted (frontend UI preview — no database connected).');
  };

  return (
    <div className="space-y-5">
      <PageHeader
        description="Search, filter, and inspect enrolled CLSU NSTP student profiles and serial numbers."
        meta={`${SAMPLE_STUDENTS.length} sample student records · Prepared for future backend directory sync`}
        actions={
          <>
            <Link
              to="/admin/student-records"
              className="inline-flex min-h-11 items-center gap-2 rounded-[9px] border border-[#e3e9e5] bg-white px-4 text-sm font-bold text-[#1c2b23] transition-colors hover:border-[#b7cdc0] hover:bg-[#f5faf7]"
            >
              <FileSpreadsheet size={16} aria-hidden="true" />
              Excel Import
            </Link>
            <Button onClick={() => setShowAddModal(true)}>
              <Plus size={16} aria-hidden="true" />
              Add Student
            </Button>
          </>
        }
      />

      <Card>
        <SearchFilterBar
          query={query}
          onQueryChange={setQuery}
          placeholder="Search by Student ID, Serial No., name, or program..."
          searchLabel="Search students"
        >
          <label className="flex min-h-11 items-center gap-2 rounded-[9px] border border-[#d6dfd9] bg-white px-3 text-xs font-semibold text-[#5b6b62]">
            <Filter size={15} aria-hidden="true" />
            <span className="visually-hidden">Filter by NSTP component</span>
            <select
              value={componentFilter}
              onChange={(event) => setComponentFilter(event.target.value)}
              className="min-h-10 bg-transparent pr-1 text-sm font-medium text-[#1c2b23] focus:outline-none"
            >
              <option value="All">All Components</option>
              <option value="CWTS">CWTS</option>
              <option value="ROTC">ROTC</option>
              <option value="LTS">LTS</option>
            </select>
          </label>

          <label className="flex min-h-11 items-center gap-2 rounded-[9px] border border-[#d6dfd9] bg-white px-3 text-xs font-semibold text-[#5b6b62]">
            <span className="visually-hidden">Filter by enrollment status</span>
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="min-h-10 bg-transparent pr-1 text-sm font-medium text-[#1c2b23] focus:outline-none"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="Inactive">Inactive</option>
            </select>
          </label>
        </SearchFilterBar>

        <div className="border-b border-[#e3e9e5] bg-[#fafcfb] px-5 py-2.5 text-xs font-semibold text-[#5b6b62]">
          Showing {filteredStudents.length} of {SAMPLE_STUDENTS.length} students
        </div>

        <DataTable
          caption="CLSU NSTP Student Information Directory"
          columns={columns}
          rows={filteredStudents}
          rowKey={(row) => row.id}
          emptyIcon={Search}
          emptyTitle="No matching students"
          emptyDescription="Try searching by another Student ID, serial number, name, or component filter."
        />

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e3e9e5] px-5 py-3.5 text-xs text-[#5b6b62]">
          <span>
            Showing 1–{filteredStudents.length} of {filteredStudents.length} entries
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled
              aria-label="Previous page"
              className="grid size-8 place-items-center rounded-lg border border-[#e3e9e5] bg-white text-[#5b6b62] disabled:opacity-45"
            >
              <ChevronLeft size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-current="page"
              className="grid size-8 place-items-center rounded-lg border border-[#ffd75e] bg-[#ffd75e] font-bold text-[#04301c]"
            >
              1
            </button>
            <button
              type="button"
              disabled
              aria-label="Next page"
              className="grid size-8 place-items-center rounded-lg border border-[#e3e9e5] bg-white text-[#5b6b62] disabled:opacity-45"
            >
              <ChevronRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </Card>

      {/* Student Profile Detail Preview Dialog */}
      <dialog
        ref={detailDialogRef}
        aria-labelledby="student-detail-title"
        className="clsu-modal w-[min(520px,100%)]"
        onClick={(event) => {
          if (event.target === detailDialogRef.current) setSelectedStudent(null);
        }}
        onCancel={(event) => {
          event.preventDefault();
          setSelectedStudent(null);
        }}
      >
        {selectedStudent && (
          <div>
            <div className="flex items-center justify-between gap-3 border-b border-[#e3e9e5] px-6 py-4">
              <div className="flex items-center gap-3">
                <AvatarBadge initials={selectedStudent.initials} index={0} />
                <div>
                  <h2 id="student-detail-title" className="font-display text-base font-bold text-[#1c2b23]">
                    {selectedStudent.name}
                  </h2>
                  <p className="text-xs text-[#5b6b62]">{selectedStudent.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                aria-label="Close student details"
                className="grid size-9 place-items-center rounded-lg border border-[#e3e9e5] text-[#5b6b62] hover:bg-[#eaf4ee] hover:text-[#04301c]"
              >
                <X size={17} aria-hidden="true" />
              </button>
            </div>

            <dl className="grid grid-cols-2 gap-4 p-6 text-sm">
              <div>
                <dt className="text-xs font-semibold text-[#5b6b62]">Student ID</dt>
                <dd className="mt-0.5 font-semibold text-[#1c2b23]">{selectedStudent.id}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#5b6b62]">NSTP Serial Number</dt>
                <dd className="mt-0.5 font-semibold text-[#064a2b]">{selectedStudent.serialNumber}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#5b6b62]">Program</dt>
                <dd className="mt-0.5 font-medium text-[#1c2b23]">{selectedStudent.program}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#5b6b62]">College</dt>
                <dd className="mt-0.5 font-medium text-[#1c2b23]">{selectedStudent.college}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#5b6b62]">Component &amp; Section</dt>
                <dd className="mt-0.5 font-medium text-[#1c2b23]">
                  {selectedStudent.component} ({selectedStudent.section})
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#5b6b62]">Academic Year &amp; Status</dt>
                <dd className="mt-1 flex items-center gap-2">
                  <span className="text-xs font-medium text-[#5b6b62]">
                    {selectedStudent.academicYear}
                  </span>
                  <StatusBadge status={selectedStudent.status} />
                </dd>
              </div>
            </dl>

            <div className="flex justify-end border-t border-[#e3e9e5] bg-[#f7f8f6] px-6 py-3.5">
              <Button variant="secondary" size="sm" onClick={() => setSelectedStudent(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </dialog>

      {/* Add Student Placeholder Form Dialog */}
      <dialog
        ref={addDialogRef}
        aria-labelledby="add-student-title"
        className="clsu-modal w-[min(540px,100%)]"
        onClick={(event) => {
          if (event.target === addDialogRef.current) setShowAddModal(false);
        }}
        onCancel={(event) => {
          event.preventDefault();
          setShowAddModal(false);
        }}
      >
        <div>
          <div className="flex items-center justify-between gap-3 border-b border-[#e3e9e5] px-6 py-4">
            <div>
              <span className="text-[11px] font-bold tracking-[0.07em] text-[#5b6b62] uppercase">
                Student Directory
              </span>
              <h2 id="add-student-title" className="font-display text-base font-bold text-[#1c2b23]">
                Add NSTP Student Record (Preview)
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setShowAddModal(false)}
              aria-label="Close form"
              className="grid size-9 place-items-center rounded-lg border border-[#e3e9e5] text-[#5b6b62] hover:bg-[#eaf4ee] hover:text-[#04301c]"
            >
              <X size={17} aria-hidden="true" />
            </button>
          </div>

          <form onSubmit={handleAddStudentSubmit} className="space-y-4 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="add-stu-id" className="mb-1 block text-xs font-bold text-[#3a4a42]">
                  Student ID
                </label>
                <input
                  id="add-stu-id"
                  name="studentId"
                  type="text"
                  required
                  placeholder="e.g. 25-01924"
                  className="min-h-11 w-full rounded-lg border border-[#cfd9d3] px-3 text-sm"
                />
              </div>
              <div>
                <label htmlFor="add-serial" className="mb-1 block text-xs font-bold text-[#3a4a42]">
                  NSTP Serial Number
                </label>
                <input
                  id="add-serial"
                  name="serialNumber"
                  type="text"
                  placeholder="e.g. C-25-010244"
                  className="min-h-11 w-full rounded-lg border border-[#cfd9d3] px-3 text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="add-fullname" className="mb-1 block text-xs font-bold text-[#3a4a42]">
                Full Name
              </label>
              <input
                id="add-fullname"
                name="fullName"
                type="text"
                required
                placeholder="e.g. Carlo R. Villanueva"
                className="min-h-11 w-full rounded-lg border border-[#cfd9d3] px-3 text-sm"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="add-program" className="mb-1 block text-xs font-bold text-[#3a4a42]">
                  Degree Program
                </label>
                <input
                  id="add-program"
                  name="program"
                  type="text"
                  required
                  placeholder="e.g. BS Information Technology"
                  className="min-h-11 w-full rounded-lg border border-[#cfd9d3] px-3 text-sm"
                />
              </div>
              <div>
                <label htmlFor="add-component" className="mb-1 block text-xs font-bold text-[#3a4a42]">
                  NSTP Component
                </label>
                <select
                  id="add-component"
                  name="component"
                  defaultValue="CWTS"
                  className="min-h-11 w-full rounded-lg border border-[#cfd9d3] bg-white px-3 text-sm"
                >
                  <option value="CWTS">CWTS</option>
                  <option value="ROTC">ROTC</option>
                  <option value="LTS">LTS</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2.5 border-t border-[#e3e9e5] pt-4">
              <Button variant="secondary" onClick={() => setShowAddModal(false)}>
                Cancel
              </Button>
              <Button type="submit">Save Preview</Button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
}
