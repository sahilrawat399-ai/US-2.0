import { ArrowLeft, Printer } from 'lucide-react';
import { COMPANY_INFO, POLICY_DOCUMENTS, PolicyTab } from '../data/agencyData';

interface PoliciesPageProps {
  activeTab: PolicyTab;
  onSelectTab: (tab: PolicyTab) => void;
  onBackHome: () => void;
  onContactSupport: () => void;
}

export function PoliciesPage({
  activeTab,
  onSelectTab,
  onBackHome,
  onContactSupport,
}: PoliciesPageProps) {
  const currentDoc =
    POLICY_DOCUMENTS.find((doc) => doc.id === activeTab) ?? POLICY_DOCUMENTS[0];

  return (
    <main className="bg-slate-50 py-12 lg:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to usrepairs.us Overview
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            Print Policy Document
          </button>
        </div>

        {/* Policy Page Header */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <p className="text-xs font-medium text-slate-500">
            Legal &amp; Governance · {COMPANY_INFO.legalName} ({COMPANY_INFO.website})
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
            Policies, Terms &amp; Service Governance
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
            Complete legal disclosures governing remote digital presence repair, digital marketing
            retainers, privacy protection, electronic delivery, and month-to-month cancellations.
          </p>

          {/* Segmented Policy Selector */}
          <div
            role="tablist"
            aria-label="Policy documents"
            className="mt-6 inline-flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
          >
            {POLICY_DOCUMENTS.map((doc) => {
              const selected = doc.id === activeTab;
              return (
                <button
                  key={doc.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectTab(doc.id)}
                  className={`min-h-[38px] rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    selected
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {doc.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Policy Document Body */}
        <article className="mt-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-10">
          <div className="border-b border-slate-200 pb-6">
            <p className="text-xs font-medium text-slate-500">{currentDoc.lastUpdated}</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900">
              {currentDoc.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {currentDoc.subtitle}
            </p>
          </div>

          <div className="mt-8 space-y-8">
            {currentDoc.sections.map((sec) => (
              <section key={sec.heading}>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {sec.heading}
                </h3>
                <div className="mt-3 space-y-3">
                  {sec.body.map((paragraph, idx) => (
                    <p key={idx} className="text-sm leading-relaxed text-slate-700">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Registered Entity Footer inside Policy */}
          <div className="mt-10 rounded-lg border border-slate-200 bg-slate-50 p-6">
            <h3 className="font-display text-sm font-bold text-slate-900">
              Compliance &amp; Legal Inquiries
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {COMPANY_INFO.legalName} · {COMPANY_INFO.address} · Email:{' '}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="font-semibold text-blue-700 hover:underline"
              >
                {COMPANY_INFO.email}
              </a>{' '}
              · Phone: {COMPANY_INFO.phone} ({COMPANY_INFO.hours})
            </p>
            <div className="mt-4">
              <button
                type="button"
                onClick={onContactSupport}
                className="inline-flex min-h-[40px] items-center rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                Contact US REPAIRS LLC Compliance Team
              </button>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
