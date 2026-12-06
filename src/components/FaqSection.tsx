import { ArrowRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { COMPANY_INFO, FAQ_ITEMS } from '../data/agencyData';

interface FaqSectionProps {
  onReadAbout: () => void;
  onOpenPolicies: () => void;
  onGetConsultation: () => void;
  onScheduleDiscovery: () => void;
}

export function FaqSection({
  onReadAbout,
  onOpenPolicies,
  onGetConsultation,
  onScheduleDiscovery,
}: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>('identity');

  return (
    <section className="bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-slate-500">Got Questions?</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Clear, transparent answers about our legal identity, remote service delivery,
              month-to-month retainers, and cancellation terms.
            </p>

            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-base font-bold text-slate-900">
                Have another question about our services or terms?
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Reach our team directly via{' '}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="font-semibold text-blue-700 hover:underline"
                >
                  {COMPANY_INFO.email}
                </a>{' '}
                or{' '}
                <a
                  href="tel:+18703398202"
                  className="font-mono text-xs font-semibold text-slate-900 hover:underline"
                >
                  {COMPANY_INFO.phone}
                </a>
                .
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
                >
                  Ask Us Directly
                </a>
                <button
                  type="button"
                  onClick={onOpenPolicies}
                  className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
                >
                  Read Full Policy Pages
                </button>
              </div>
            </div>
          </div>

          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white lg:col-span-7">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="p-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="flex w-full items-start justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700"
                  >
                    <span className="font-display text-base font-bold text-slate-900">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`mt-0.5 h-5 w-5 shrink-0 text-slate-500 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-slate-900' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="mt-3 text-sm leading-relaxed text-slate-600">
                      <p>{item.answer}</p>
                      {item.hasAboutLink && (
                        <button
                          type="button"
                          onClick={onReadAbout}
                          className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                        >
                          Read About US REPAIRS LLC
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom High-Intent Conversion Banner */}
        <div className="mt-16 rounded-xl border border-slate-200 bg-slate-900 px-6 py-12 text-center text-white sm:px-12">
          <p className="text-xs font-medium text-slate-400">
            Ready To Grow Your Business?
          </p>
          <h2 className="mx-auto mt-2 max-w-2xl font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Maximize Your Market Share.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Let&apos;s build a digital marketing strategy that delivers measurable results, lowers
            customer acquisition costs, and drives sustainable online growth.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onGetConsultation}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap cursor-pointer"
            >
              Get Free Consultation
            </button>
            <button
              type="button"
              onClick={onScheduleDiscovery}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-700 bg-slate-800 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-700 whitespace-nowrap cursor-pointer"
            >
              Schedule Discovery Call
            </button>
          </div>

          <p className="mt-5 text-xs text-slate-400">
            Includes 1 Free Google Search Gap Report · No Obligation Required
          </p>
        </div>
      </div>
    </section>
  );
}
