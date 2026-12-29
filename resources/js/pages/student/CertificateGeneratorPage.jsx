import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { ArrowDownToLine, FileBadge, GraduationCap, Printer } from 'lucide-react';
import Button from '../../components/ui/Button';
import { Card, CardHeader } from '../../components/ui/Card';
import PageHeader from '../../components/ui/PageHeader';
import { CERTIFICATE_TEMPLATES, STUDENT_CURRENT_PROFILE } from '../../data/mockData';

export default function CertificateGeneratorPage() {
  const { showToast } = useOutletContext();
  const [templateId, setTemplateId] = useState(CERTIFICATE_TEMPLATES[0].id);
  const [purposeNote, setPurposeNote] = useState('Official Academic & Scholarship Reference');

  const template =
    CERTIFICATE_TEMPLATES.find((item) => item.id === templateId) || CERTIFICATE_TEMPLATES[0];

  const issuedDate = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  return (
    <div className="space-y-6">
      <PageHeader
        description="Configure and preview your official CLSU NSTP certificate layout before requesting or downloading."
        meta="Visual certificate preview — PDF generation and digital verification will be connected in backend integration"
        actions={
          <>
            <Button variant="secondary" onClick={() => window.print()}>
              <Printer size={16} aria-hidden="true" />
              Print Preview
            </Button>
            <Button
              onClick={() =>
                showToast(
                  `${template.title} PDF generation will be connected to the backend certificate service.`,
                )
              }
            >
              <ArrowDownToLine size={16} aria-hidden="true" />
              Download PDF (Preview)
            </Button>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,370px)_minmax(0,1fr)]">
        {/* Configuration Controls */}
        <Card aria-labelledby="cert-config-heading" className="self-start">
          <CardHeader
            titleId="cert-config-heading"
            title="Certificate Options"
            description="Choose a certificate template and customize the reference note."
          />

          <div className="space-y-5 p-5">
            <fieldset>
              <legend className="mb-2.5 block text-xs font-bold tracking-[0.04em] text-[#3a4a42] uppercase">
                Certificate Template
              </legend>
              <div className="space-y-2">
                {CERTIFICATE_TEMPLATES.map((item) => {
                  const checked = item.id === templateId;
                  return (
                    <label
                      key={item.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                        checked
                          ? 'border-[#064a2b] bg-[#eaf4ee] text-[#04301c]'
                          : 'border-[#e3e9e5] bg-white text-[#1c2b23] hover:border-[#b7cdc0]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="certificateTemplate"
                        value={item.id}
                        checked={checked}
                        onChange={() => setTemplateId(item.id)}
                        className="mt-0.5 size-4 shrink-0 accent-[#064a2b]"
                      />
                      <span className="min-w-0">
                        <strong className="block text-sm font-bold">{item.title}</strong>
                        <span className="mt-0.5 block text-xs text-[#5b6b62]">{item.subtitle}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="cert-purpose-note"
                className="mb-1.5 block text-xs font-bold text-[#3a4a42]"
              >
                Purpose / Reference Line
              </label>
              <input
                id="cert-purpose-note"
                type="text"
                value={purposeNote}
                onChange={(event) => setPurposeNote(event.target.value)}
                maxLength={120}
                placeholder="e.g. Scholarship Requirement"
                className="min-h-11 w-full rounded-[9px] border border-[#cfd9d3] bg-white px-3 text-sm text-[#1c2b23]"
              />
            </div>

            <div className="rounded-xl border border-[#e3e9e5] bg-[#f7f8f6] p-4">
              <h3 className="text-xs font-bold tracking-[0.05em] text-[#5b6b62] uppercase">
                Verified Student Record (Sample)
              </h3>
              <dl className="mt-2.5 space-y-2 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-[#5b6b62]">Full Name</dt>
                  <dd className="font-bold text-[#1c2b23]">{STUDENT_CURRENT_PROFILE.name}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#5b6b62]">Student ID</dt>
                  <dd className="font-semibold text-[#1c2b23]">{STUDENT_CURRENT_PROFILE.id}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#5b6b62]">Serial Number</dt>
                  <dd className="font-bold text-[#064a2b]">
                    {STUDENT_CURRENT_PROFILE.serialNumber}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#5b6b62]">Program</dt>
                  <dd className="font-semibold text-[#1c2b23]">{STUDENT_CURRENT_PROFILE.program}</dd>
                </div>
              </dl>
            </div>
          </div>
        </Card>

        {/* Live Certificate Preview Sheet */}
        <Card aria-labelledby="cert-preview-heading">
          <CardHeader
            titleId="cert-preview-heading"
            title="Live Certificate Preview"
            description="Official CLSU NSTP institutional layout preview"
            action={
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf4ee] px-3 py-1 text-xs font-bold text-[#064a2b]">
                <FileBadge size={14} aria-hidden="true" />
                Draft Preview
              </span>
            }
          />

          <div className="bg-[#f0f4f1] p-4 sm:p-7">
            <article className="mx-auto max-w-[780px] rounded-xl border-4 border-double border-[#064a2b] bg-white p-6 shadow-[0_14px_35px_rgba(4,48,28,0.1)] sm:p-10">
              <div className="rounded-lg border border-[#f2b705]/70 px-5 py-7 text-center sm:px-10 sm:py-9">
                {/* Institutional Header */}
                <div className="flex flex-col items-center">
                  <div
                    className="clsu-brand-emblem grid size-14 place-items-center rounded-full border-2 border-[#04301c] text-[#04301c]"
                    aria-hidden="true"
                  >
                    <GraduationCap size={28} strokeWidth={2} />
                  </div>
                  <p className="mt-3 text-[11px] font-semibold tracking-[0.14em] text-[#5b6b62] uppercase">
                    Republic of the Philippines
                  </p>
                  <p className="mt-0.5 font-display text-base font-extrabold tracking-[0.03em] text-[#04301c] uppercase sm:text-lg">
                    Central Luzon State University
                  </p>
                  <p className="text-xs text-[#5b6b62]">
                    Science City of Muñoz, Nueva Ecija · National Service Training Program Office
                  </p>
                </div>

                <div className="mx-auto my-5 h-0.5 w-24 bg-gradient-to-r from-[#04301c] via-[#f2b705] to-[#04301c]" />

                {/* Certificate Heading */}
                <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[#04301c] sm:text-3xl">
                  {template.title}
                </h3>
                <p className="mt-1 text-xs font-bold tracking-[0.09em] text-[#0a6b3c] uppercase">
                  {template.subtitle}
                </p>

                <p className="mt-6 text-xs font-medium tracking-[0.06em] text-[#5b6b62] uppercase">
                  This certifies that
                </p>

                <p className="mt-2 font-display text-2xl font-extrabold text-[#1c2b23] sm:text-[28px]">
                  {STUDENT_CURRENT_PROFILE.name}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#5b6b62]">
                  {STUDENT_CURRENT_PROFILE.program} · Student ID: {STUDENT_CURRENT_PROFILE.id}
                </p>

                <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#33433b]">
                  {template.bodyPrefix}{' '}
                  <strong className="text-[#1c2b23]">
                    {STUDENT_CURRENT_PROFILE.academicYear} ({STUDENT_CURRENT_PROFILE.semester})
                  </strong>
                  .
                </p>

                {/* Serial / Verification Block */}
                <div className="mx-auto mt-6 inline-flex flex-wrap items-center justify-center gap-4 rounded-xl border border-[#e3e9e5] bg-[#f7f8f6] px-5 py-3 text-xs">
                  <div>
                    <span className="block text-[10px] font-bold tracking-[0.08em] text-[#5b6b62] uppercase">
                      {template.serialLabel}
                    </span>
                    <strong className="font-display text-sm font-extrabold text-[#064a2b]">
                      {STUDENT_CURRENT_PROFILE.serialNumber}
                    </strong>
                  </div>
                  <span className="hidden h-7 w-px bg-[#d6dfd9] sm:block" aria-hidden="true" />
                  <div>
                    <span className="block text-[10px] font-bold tracking-[0.08em] text-[#5b6b62] uppercase">
                      Date Issued
                    </span>
                    <strong className="font-semibold text-[#1c2b23]">{issuedDate}</strong>
                  </div>
                </div>

                {purposeNote.trim() && (
                  <p className="mt-4 text-xs text-[#5b6b62]">
                    Issued upon request for:{' '}
                    <strong className="text-[#1c2b23]">{purposeNote.trim()}</strong>
                  </p>
                )}

                {/* Signatories */}
                <div className="mt-10 grid gap-8 pt-4 sm:grid-cols-2">
                  <div>
                    <div className="mx-auto mb-2 h-px w-48 bg-[#8fa498]" />
                    <strong className="block text-sm font-bold text-[#1c2b23]">
                      {template.signatoryLeft.name}
                    </strong>
                    <span className="block text-xs text-[#5b6b62]">
                      {template.signatoryLeft.title}
                    </span>
                  </div>
                  <div>
                    <div className="mx-auto mb-2 h-px w-48 bg-[#8fa498]" />
                    <strong className="block text-sm font-bold text-[#1c2b23]">
                      {template.signatoryRight.name}
                    </strong>
                    <span className="block text-xs text-[#5b6b62]">
                      {template.signatoryRight.title}
                    </span>
                  </div>
                </div>

                <p className="mt-8 text-[10px] font-semibold tracking-[0.08em] text-[#6d7d74] uppercase">
                  Verification Code: CLSU-NSTP-2026-PREVIEW · Not valid without official office seal
                </p>
              </div>
            </article>
          </div>
        </Card>
      </div>
    </div>
  );
}
