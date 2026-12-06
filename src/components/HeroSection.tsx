import { ArrowRight, Calendar } from 'lucide-react';
import { useState } from 'react';

interface HeroSectionProps {
  onRequestAudit: () => void;
  onBookConsultation: () => void;
}

export function HeroSection({ onRequestAudit, onBookConsultation }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const trustMarkers = [
    'Wyoming Registered LLC (US REPAIRS LLC)',
    '100% Remote Electronic Delivery',
    'Transparent USD Pricing & Scope',
    'Strategic Campaign Optimization',
    'Direct Specialist Support',
    'Structured Analytics & Transparency',
  ];

  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-12 sm:px-6 lg:px-8 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left proposition column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-slate-500">
                Digital Marketing &amp; Online Business Solutions · 100% Remote Delivery · Month-to-Month Retainers
              </p>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-slate-900"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                  lineHeight: 1.08,
                  textWrap: 'balance',
                }}
              >
                Digital Marketing Solutions Built for Business Growth.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
                US REPAIRS LLC is a limited liability company registered in the State of Wyoming,
                United States, operating through <span className="font-semibold text-slate-900">usrepairs.us</span> to
                repair and strengthen digital presence, improve search visibility, and drive sustainable
                online customer acquisition.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onRequestAudit}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  Request Free Marketing Audit
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onBookConsultation}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <Calendar className="h-4 w-4 text-slate-600" aria-hidden="true" />
                  Book Strategy Consultation
                </button>
              </div>
            </div>

            <div className="mt-10 border-t border-slate-200 pt-6">
              <p className="text-xs text-slate-500">
                Data-Driven Strategy · Registered at 30 N Gould Street, Suite R, Sheridan, WY 82801 · Client-owned ad &amp; analytics accounts
              </p>
            </div>
          </div>

          {/* Right focal visual & attribution matrix */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-900 text-white overflow-hidden lg:col-span-6">
            <div className="relative aspect-video w-full overflow-hidden bg-slate-800">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/hero_digital_strategy_1796545668162.jpg"
                  alt="US REPAIRS LLC remote digital marketing strategy team reviewing search and campaign analytics"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-end bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-6">
                  <p className="font-display text-lg font-semibold text-white">
                    usrepairs.us — Remote Strategy Studio
                  </p>
                  <p className="text-sm text-slate-300">
                    Search Visibility · Paid Acquisition · Conversion Optimization
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent"
              />
              <div className="absolute bottom-3 left-5 right-5 flex items-baseline justify-between gap-4">
                <span className="font-display text-sm font-semibold tracking-tight text-white">
                  Campaign Optimization Matrix
                </span>
                <span className="text-xs text-slate-300">
                  Multi-Channel Attribution Feed · Sample Illustrative Data
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-y divide-slate-800 border-t border-slate-800 sm:grid-cols-4 sm:divide-y-0">
              <div className="p-4">
                <p className="text-xs text-slate-400">Qualified Inquiries</p>
                <p className="mt-1 font-mono text-xl font-semibold text-white tabular-nums">
                  84 <span className="text-xs font-medium text-blue-400">+148%</span>
                </p>
                <p className="mt-1 text-[11px] text-slate-400">Filtered &amp; synced to CRM</p>
              </div>
              <div className="p-4">
                <p className="text-xs text-slate-400">Blended CPA</p>
                <p className="mt-1 font-mono text-xl font-semibold text-white tabular-nums">
                  $28.40 <span className="text-xs font-medium text-blue-400">-32%</span>
                </p>
                <p className="mt-1 text-[11px] text-slate-400">Search &amp; social pacing</p>
              </div>
              <div className="p-4">
                <p className="text-xs text-slate-400">Google Ads</p>
                <p className="mt-1 font-mono text-xl font-semibold text-white tabular-nums">
                  3.8x ROAS
                </p>
                <p className="mt-1 text-[11px] text-slate-400">Month 4 scaling cycle</p>
              </div>
              <div className="p-4">
                <p className="text-xs text-slate-400">Organic SEO</p>
                <p className="mt-1 font-mono text-xl font-semibold text-white tabular-nums">
                  +124 KWs
                </p>
                <p className="mt-1 text-[11px] text-slate-400">Month 1–4 progression</p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 3-column operational promise strip below hero split */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50 md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="p-6">
            <h2 className="font-display text-base font-semibold text-slate-900">
              100% Remote Delivery
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Seamless collaboration across US &amp; global clients with electronic delivery of all audits, assets, and updates.
            </p>
          </div>
          <div className="p-6">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Clear Written Scope
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Deliverables, USD pricing, and terms confirmed in writing for client authorization before purchase.
            </p>
          </div>
          <div className="p-6">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Transparent Analytics
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Bi-weekly reviews and verified channel attribution inside client-owned GA4 and ad accounts.
            </p>
          </div>
        </div>

        {/* Verified baseline credentials strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-slate-100 pt-5 text-xs text-slate-500">
          {trustMarkers.map((marker) => (
            <span key={marker} className="whitespace-nowrap">
              {marker}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
