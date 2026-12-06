import { ArrowRight, Check, X } from 'lucide-react';
import { useState } from 'react';
import { SERVICES_LIST, ServiceItem } from '../data/agencyData';

interface ServicesSectionProps {
  onSelectServiceQuote: (serviceTitle: string) => void;
  onExploreServicesPage?: () => void;
  isDedicatedPage?: boolean;
}

export function ServicesSection({
  onSelectServiceQuote,
  onExploreServicesPage,
  isDedicatedPage = false,
}: ServicesSectionProps) {
  const [activeDeliverableService, setActiveDeliverableService] =
    useState<ServiceItem | null>(null);

  return (
    <section id="services" className="border-b border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-slate-500">
              Our Services · Remote Electronic Delivery
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Digital Marketing &amp; Online Business Solutions
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              US REPAIRS LLC (usrepairs.us) delivers structured, remote digital marketing services
              with transparent USD pricing and electronic deliverables tailored to your growth goals.
            </p>
          </div>

          {!isDedicatedPage && onExploreServicesPage && (
            <button
              type="button"
              onClick={onExploreServicesPage}
              className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer md:self-auto"
            >
              Explore Dedicated Services Page
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* 6-service architectural grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-6 transition-colors hover:border-slate-300"
            >
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {service.index} · Remote Delivery
                </p>

                <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>

                <div className="mt-6 border-t border-slate-200 pt-5">
                  <p className="text-xs font-medium text-slate-500">
                    Standard Package Starting At
                  </p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                      {service.price}
                    </span>
                    <span className="text-xs text-slate-600">{service.billingCycle}</span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-500">{service.note}</p>
                </div>

                <div className="mt-5 border-t border-slate-200 pt-5">
                  <p className="text-xs font-semibold text-slate-900">Key Benefits</p>
                  <ul className="mt-2.5 space-y-2">
                    {service.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                          aria-hidden="true"
                        />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveDeliverableService(service)}
                  className="inline-flex min-h-[40px] flex-1 items-center justify-center rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700"
                >
                  View Deliverables
                </button>
                <button
                  type="button"
                  onClick={() => onSelectServiceQuote(service.title)}
                  className="inline-flex min-h-[40px] flex-1 items-center justify-center rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700"
                >
                  Get a Quote
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Deliverables Drawer / Modal */}
      {activeDeliverableService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="deliverables-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setActiveDeliverableService(null)}
        >
          <div
            className="w-full max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {activeDeliverableService.index} · Remote Electronic Deliverables
                </p>
                <h3
                  id="deliverables-modal-title"
                  className="mt-1 font-display text-xl font-bold text-slate-900"
                >
                  {activeDeliverableService.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close deliverables dialog"
                onClick={() => setActiveDeliverableService(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                <div>
                  <span className="text-xs text-slate-500">Starting Investment</span>
                  <p className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                    {activeDeliverableService.price}{' '}
                    <span className="font-sans text-xs font-normal text-slate-600">
                      {activeDeliverableService.billingCycle}
                    </span>
                  </p>
                </div>
                <span className="text-xs text-slate-600">
                  {activeDeliverableService.note}
                </span>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-900">
                  Included Electronic Deliverables
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeDeliverableService.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-4 text-xs text-slate-600 sm:grid-cols-2">
                <div>
                  <span className="block font-semibold text-slate-900">Delivery Format</span>
                  <span className="mt-1 block leading-relaxed">
                    {activeDeliverableService.deliveryFormat}
                  </span>
                </div>
                <div>
                  <span className="block font-semibold text-slate-900">Turnaround Cadence</span>
                  <span className="mt-1 block leading-relaxed">
                    {activeDeliverableService.turnaround}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5">
              <button
                type="button"
                onClick={() => setActiveDeliverableService(null)}
                className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = activeDeliverableService.title;
                  setActiveDeliverableService(null);
                  onSelectServiceQuote(title);
                }}
                className="min-h-[40px] rounded-lg bg-blue-700 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer"
              >
                Request Scope &amp; Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
