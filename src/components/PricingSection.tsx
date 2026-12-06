import { Check } from 'lucide-react';
import { PRICING_TIERS } from '../data/agencyData';

interface PricingSectionProps {
  onSelectTierQuote: (tierName: string) => void;
}

export function PricingSection({ onSelectTierQuote }: PricingSectionProps) {
  return (
    <section id="pricing" className="border-b border-slate-200 bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-slate-500">
            Transparent Pricing Plans (USD)
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Digital Marketing Pricing Packages
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Clear US dollar packages with defined deliverables. Custom service pricing can also be
            discussed directly with our team to fit your scope and growth objectives.
          </p>
        </div>

        {/* 4-tier USD pricing grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {PRICING_TIERS.map((tier) => {
            const isPopular = Boolean(tier.popular);
            return (
              <article
                key={tier.id}
                className={`flex flex-col justify-between rounded-xl border p-6 ${
                  isPopular
                    ? 'border-blue-700 bg-white ring-1 ring-blue-700/20'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-semibold ${
                      isPopular ? 'text-blue-700' : 'text-slate-500'
                    }`}
                  >
                    {tier.tierKicker}
                  </p>

                  <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900">
                    {tier.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {tier.description}
                  </p>

                  <div className="mt-6 border-y border-slate-200 py-4">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                        {tier.price}
                      </span>
                      {tier.period && (
                        <span className="text-sm text-slate-600">{tier.period}</span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{tier.billing}</p>
                  </div>

                  <div className="mt-5">
                    <p className="text-xs font-semibold text-slate-900">What&apos;s Included</p>
                    <ul className="mt-3 space-y-2.5">
                      {tier.included.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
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

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <p className="text-xs font-semibold text-slate-900">
                      Deliverables &amp; Reporting
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {tier.deliverables.map((del) => (
                        <li key={del} className="text-xs leading-relaxed text-slate-600">
                          · {del}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectTierQuote(tier.name)}
                    className={`inline-flex min-h-[44px] w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700 ${
                      isPopular
                        ? 'bg-blue-700 text-white hover:bg-blue-800'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    {tier.ctaLabel}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Transparent Billing & Direct Ad Spend clarification */}
        <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <h3 className="font-display text-base font-bold text-slate-900">
            Transparent Billing, Electronic Delivery &amp; Custom Quotes
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            All services from US REPAIRS LLC (usrepairs.us) are stated in US dollars (USD) and
            delivered remotely through email, scheduled online meetings, digital reports, and shared
            workspaces. Any direct advertising spend on Google Ads or Meta Ads is paid separately by
            the client to those advertising platforms. Custom service pricing can be discussed
            directly with our team at{' '}
            <a href="mailto:info@usrepairs.us" className="font-semibold text-blue-700 hover:underline">
              info@usrepairs.us
            </a>{' '}
            before purchase.
          </p>
        </div>
      </div>
    </section>
  );
}
