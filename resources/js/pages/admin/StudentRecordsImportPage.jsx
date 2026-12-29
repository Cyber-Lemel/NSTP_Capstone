import { useRef, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  ArrowDownToLine,
  CheckCircle2,
  FileSpreadsheet,
  Info,
  Upload,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import { Card, CardHeader } from '../../components/ui/Card';
import DataTable from '../../components/ui/DataTable';
import PageHeader from '../../components/ui/PageHeader';
import StatusBadge from '../../components/ui/StatusBadge';
import { EXCEL_TEMPLATE_COLUMNS, SAMPLE_IMPORT_BATCHES } from '../../data/mockData';

export default function StudentRecordsImportPage() {
  const { showToast } = useOutletContext();
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [component, setComponent] = useState('CWTS');
  const [academicYear, setAcademicYear] = useState('2025-2026');

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile({
        name: file.name,
        sizeKb: Math.max(1, Math.round(file.size / 1024)),
      });
    }
  };

  const handlePreviewUpload = (event) => {
    event.preventDefault();
    if (!selectedFile) {
      showToast('Please select an Excel or CSV spreadsheet first.');
      return;
    }
    showToast(
      `Selected "${selectedFile.name}" (${component}, AY ${academicYear}) — Excel parsing will be connected in backend integration.`,
    );
  };

  const batchColumns = [
    {
      key: 'id',
      label: 'Batch ID',
      render: (row) => <code className="font-semibold text-[#1c2b23]">{row.id}</code>,
    },
    {
      key: 'fileName',
      label: 'Spreadsheet File',
      render: (row) => (
        <div className="flex items-center gap-2.5">
          <span
            className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#eaf4ee] text-[#064a2b]"
            aria-hidden="true"
          >
            <FileSpreadsheet size={16} />
          </span>
          <strong className="font-semibold text-[#1c2b23]">{row.fileName}</strong>
        </div>
      ),
    },
    {
      key: 'component',
      label: 'Component',
      render: (row) => (
        <span className="rounded-md border border-[#e3e9e5] bg-[#f7f8f6] px-2 py-0.5 text-xs font-bold text-[#04301c]">
          {row.component}
        </span>
      ),
    },
    { key: 'uploadedBy', label: 'Uploaded By' },
    {
      key: 'validRows',
      label: 'Rows Summary',
      render: (row) => (
        <span className="tabular-nums">
          <strong className="text-[#064a2b]">{row.validRows}</strong> / {row.totalRows} valid
          {row.skippedRows > 0 ? ` (${row.skippedRows} skipped)` : ''}
        </span>
      ),
    },
    { key: 'uploadedAt', label: 'Uploaded' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        description="Upload NSTP student masterlist spreadsheets and monitor previous batch imports."
        meta="Supports .xlsx, .xls, and .csv templates · UI placeholder prepared for future backend Excel parser"
        actions={
          <Button
            variant="secondary"
            onClick={() =>
              showToast('CLSU NSTP Excel template download will be linked to backend storage.')
            }
          >
            <ArrowDownToLine size={16} aria-hidden="true" />
            Download Excel Template
          </Button>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        {/* Upload Form Card */}
        <Card aria-labelledby="upload-masterlist-heading">
          <CardHeader
            titleId="upload-masterlist-heading"
            title="Import Student Records Spreadsheet"
            description="Choose the NSTP component, academic year, and Excel file to queue a batch import."
          />

          <form onSubmit={handlePreviewUpload} className="space-y-5 p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="import-component"
                  className="mb-1.5 block text-xs font-bold text-[#3a4a42]"
                >
                  NSTP Component
                </label>
                <select
                  id="import-component"
                  name="component"
                  value={component}
                  onChange={(event) => setComponent(event.target.value)}
                  className="min-h-11 w-full rounded-[9px] border border-[#cfd9d3] bg-white px-3 text-sm text-[#1c2b23]"
                >
                  <option value="CWTS">CWTS — Civic Welfare Training Service</option>
                  <option value="ROTC">ROTC — Reserve Officers&apos; Training Corps</option>
                  <option value="LTS">LTS — Literacy Training Service</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="import-ay"
                  className="mb-1.5 block text-xs font-bold text-[#3a4a42]"
                >
                  Academic Year
                </label>
                <select
                  id="import-ay"
                  name="academicYear"
                  value={academicYear}
                  onChange={(event) => setAcademicYear(event.target.value)}
                  className="min-h-11 w-full rounded-[9px] border border-[#cfd9d3] bg-white px-3 text-sm text-[#1c2b23]"
                >
                  <option value="2025-2026">AY 2025–2026</option>
                  <option value="2024-2025">AY 2024–2025</option>
                  <option value="2023-2024">AY 2023–2024</option>
                </select>
              </div>
            </div>

            {/* File Dropzone Placeholder */}
            <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#b6cfc0] bg-[#f4faf6] px-6 py-8 text-center">
              <div
                className="mb-3 grid size-12 place-items-center rounded-xl bg-[#eaf4ee] text-[#064a2b]"
                aria-hidden="true"
              >
                <Upload size={22} />
              </div>
              <p className="font-display text-sm font-bold text-[#1c2b23]">
                {selectedFile
                  ? selectedFile.name
                  : 'Select an Excel (.xlsx, .xls) or CSV student masterlist'}
              </p>
              <p className="mt-1 text-xs text-[#5b6b62]">
                {selectedFile
                  ? `File ready for preview (${selectedFile.sizeKb} KB)`
                  : 'Ensure the first worksheet matches the required CLSU NSTP columns.'}
              </p>

              <input
                ref={fileInputRef}
                id="excel-file-input"
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={handleFileChange}
                className="visually-hidden"
              />

              <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <FileSpreadsheet size={15} aria-hidden="true" />
                  {selectedFile ? 'Change File' : 'Browse Spreadsheet'}
                </Button>
                {selectedFile && (
                  <Button variant="ghost" size="sm" onClick={() => setSelectedFile(null)}>
                    Clear
                  </Button>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-[#0a6b3c]/20 bg-[#f4faf6] p-3.5 text-xs text-[#1c2b23]">
              <Info size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-[#064a2b]" />
              <p className="leading-relaxed text-[#465a4f]">
                <strong className="font-bold text-[#04301c]">Frontend UI Stage:</strong> File
                selection works for layout preview only. Server-side Excel parsing, duplicate
                checking, and database insertion will be implemented in the backend phase.
              </p>
            </div>

            <div className="flex justify-end">
              <Button type="submit">
                <Upload size={16} aria-hidden="true" />
                Queue Import Preview
              </Button>
            </div>
          </form>
        </Card>

        {/* Required Column Guide */}
        <Card aria-labelledby="columns-guide-heading">
          <CardHeader
            titleId="columns-guide-heading"
            title="Required Spreadsheet Columns"
            description="Standard column headers expected on Worksheet 1 of every CLSU NSTP masterlist"
          />
          <div className="divide-y divide-[#e3e9e5]">
            {EXCEL_TEMPLATE_COLUMNS.map((col) => (
              <div
                key={col.column}
                className="flex items-center justify-between gap-3 px-5 py-3 text-sm"
              >
                <div className="min-w-0">
                  <strong className="block font-semibold text-[#1c2b23]">{col.column}</strong>
                  <span className="text-xs text-[#5b6b62]">Example: {col.example}</span>
                </div>
                {col.required ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#eaf4ee] px-2.5 py-0.5 text-[11px] font-bold text-[#064a2b]">
                    <CheckCircle2 size={12} aria-hidden="true" /> Required
                  </span>
                ) : (
                  <span className="rounded-full bg-[#f1f4f2] px-2.5 py-0.5 text-[11px] font-semibold text-[#5b6b62]">
                    Optional
                  </span>
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Batch History */}
      <Card aria-labelledby="import-history-heading">
        <CardHeader
          titleId="import-history-heading"
          title="Recent Excel Import Batches"
          description="Sample history of uploaded CLSU NSTP masterlists"
        />
        <DataTable
          caption="Recent Excel import batches"
          columns={batchColumns}
          rows={SAMPLE_IMPORT_BATCHES}
          rowKey={(row) => row.id}
        />
      </Card>
    </div>
  );
}
