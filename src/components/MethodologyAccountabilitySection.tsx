import { ArrowRight } from 'lucide-react';
import {
  ACCOUNTABILITY_STANDARDS,
  METHODOLOGY_PHASES,
} from '../data/agencyData';

interface MethodologyAccountabilitySectionProps {
  onExplorePricing: () => void;
  onRequestWalkthrough: () => void;
  onAboutAgency: () => void;
}

export function MethodologyAccountabilitySection({
  onExplorePricing,
  onRequestWalkthrough,
  onAboutAgency,
}: MethodologyAccountabilitySectionProps) {
  return (
    <section className="border-b border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Methodology 6-Phase Grid */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-slate-500">Our Methodology</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              How We Work
            </h2>
            <p className="mt-2 text-base leading-relaxed text-slate-600">
              A structured, transparent operational process designed to eliminate marketing
              guesswork and establish continuous campaign optimization.
            </p>
          </div>

          <button
            type="button"
            onClick={onExplorePricing}
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer md:self-auto"
          >
            Explore Marketing Plans &amp; Retainers
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {METHODOLOGY_PHASES.map((phase) => (
            <div
              key={phase.number}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-2xl font-bold text-slate-300 tabular-nums">
                    {phase.number}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {phase.phaseLabel}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
                  {phase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {phase.description}
                </p>
              </div>
              <p className="mt-5 border-t border-slate-100 pt-3 text-xs font-medium text-blue-700">
                Verified Deliverable Output
              </p>
            </div>
          ))}
        </div>

        {/* Client Accountability & Approach */}
        <div className="mt-16 rounded-xl border border-slate-200 bg-slate-900 p-6 text-white sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-slate-400">
                Client Accountability &amp; Approach
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Our Approach to Verified Client Growth
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Operating remotely under US REPAIRS LLC (d/b/a usrepairs.us), we prioritize
                transparent account ownership, documented deliverables, and verifiable metrics over hype.
              </p>

              <div className="mt-8 rounded-lg border border-slate-800 bg-slate-950/60 p-5">
                <h3 className="font-display text-sm font-semibold text-white">
                  Client Confidentiality &amp; Portfolio Samples Upon Request
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  To protect client campaign data and non-disclosure agreements, we do not publish
                  unverified testimonials or synthetic metrics. Verified campaign walkthroughs and
                  tailored strategy examples are shared directly during scheduled consultations.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onRequestWalkthrough}
                    className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap cursor-pointer"
                  >
                    Request Walkthrough
                  </button>
                  <button
                    type="button"
                    onClick={onAboutAgency}
                    className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                  >
                    About Our Agency
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {ACCOUNTABILITY_STANDARDS.map((std) => (
                <div
                  key={std.number}
                  className="rounded-lg border border-slate-800 bg-slate-950/40 p-5"
                >
                  <p className="font-mono text-xs font-medium text-blue-400">
                    {std.number}
                  </p>
                  <h3 className="mt-2 font-display text-base font-bold text-white">
                    {std.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {std.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
