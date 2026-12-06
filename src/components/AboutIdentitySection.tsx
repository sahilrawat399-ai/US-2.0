import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { AGENCY_STRENGTHS, COMPANY_INFO } from '../data/agencyData';

interface AboutIdentitySectionProps {
  onReadCompanyStory?: () => void;
  onViewPricing?: () => void;
  isDedicatedPage?: boolean;
}

export function AboutIdentitySection({
  onReadCompanyStory,
  onViewPricing,
  isDedicatedPage = false,
}: AboutIdentitySectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about" className="border-b border-slate-200 bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top split: Narrative & editorial workspace photograph */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium text-slate-500">
                About usrepairs.us · Why Businesses Choose Us
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Repairing &amp; Strengthening Digital Presence
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Operated remotely by <strong className="font-semibold text-slate-900">US REPAIRS LLC</strong>,
                we combine technical digital execution, modern web optimization, and performance
                marketing to help US and global businesses improve search visibility and customer acquisition.
              </p>
              <p className="mt-4 rounded-lg border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700">
                <strong className="font-semibold text-slate-900">Remote Marketing &amp; Digital Presence Scope:</strong>{' '}
                Operating through usrepairs.us, US REPAIRS LLC provides exclusively remote and
                electronically delivered digital marketing and online business solutions—helping
                businesses repair and strengthen their digital presence, search visibility, websites,
                and customer acquisition. We do not perform physical computer or hardware repair services.
              </p>
            </div>

            {!isDedicatedPage && onReadCompanyStory && (
              <div className="mt-6">
                <button
                  type="button"
                  onClick={onReadCompanyStory}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-100 cursor-pointer"
                >
                  Read Full Company Story &amp; Leadership
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-6">
            <div className="aspect-[4/3] w-full bg-slate-100">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/about_agency_workspace_1796545668261.jpg"
                  alt="Remote digital marketing specialist analyzing search console metrics and campaign dashboards"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-end bg-gradient-to-br from-slate-800 to-slate-950 p-6 text-white">
                  <p className="font-display text-lg font-bold">US REPAIRS LLC</p>
                  <p className="text-sm text-slate-300">
                    100% Remote Electronic Delivery Across the United States
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 7 Agency Operational Strengths */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-slate-200 pt-12 md:grid-cols-2 lg:grid-cols-3">
          {AGENCY_STRENGTHS.map((strength, index) => (
            <div key={strength.title}>
              <p className="font-mono text-xs font-medium text-slate-400">
                0{index + 1}
              </p>
              <h3 className="mt-1.5 font-display text-base font-bold text-slate-900">
                {strength.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {strength.description}
              </p>
            </div>
          ))}
        </div>

        {/* Verified Company Identity & Registration Dossier */}
        <div className="mt-14 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Verified Entity Registration
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                Company Identity &amp; Registration
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Verified entity details for {COMPANY_INFO.legalName} ({COMPANY_INFO.website})
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {onViewPricing && (
                <button
                  type="button"
                  onClick={onViewPricing}
                  className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                >
                  View Flexible Pricing
                </button>
              )}
              {!isDedicatedPage && onReadCompanyStory && (
                <button
                  type="button"
                  onClick={onReadCompanyStory}
                  className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap cursor-pointer"
                >
                  Meet Leadership &amp; Full About Page
                </button>
              )}
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-xs font-medium text-slate-500">Legal Business Name</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">
                {COMPANY_INFO.legalName}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Operating Website</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">
                {COMPANY_INFO.website}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Entity Type &amp; State</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">
                {COMPANY_INFO.entityType}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Founder &amp; Managing Member</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">
                {COMPANY_INFO.founder}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Business Activity</dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">
                {COMPANY_INFO.activity}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Service Area &amp; Delivery</dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">
                {COMPANY_INFO.serviceArea}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Registered Business Address</dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">
                {COMPANY_INFO.address}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Direct Contact &amp; Hours</dt>
              <dd className="mt-1 space-y-0.5 text-sm font-medium text-slate-800">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="block text-blue-700 hover:underline"
                >
                  {COMPANY_INFO.email}
                </a>
                <a
                  href="tel:+18703398202"
                  className="block font-mono text-xs text-slate-700 hover:underline"
                >
                  {COMPANY_INFO.phone}
                </a>
                <span className="block text-xs text-slate-500">{COMPANY_INFO.hours}</span>
              </dd>
            </div>
          </dl>

          <p className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-500">
            {COMPANY_INFO.deliveryNotice} · All engagements operate under written USD scope authorization.
          </p>
        </div>
      </div>
    </section>
  );
}
