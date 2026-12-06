import { useState } from 'react';
import { DASHBOARD_MONTHS, VELOCITY_STAGES } from '../data/agencyData';

export function PerformanceDashboard() {
  const [selectedMonthId, setSelectedMonthId] = useState<string>('m4');
  const [metricView, setMetricView] = useState<'all' | 'leads' | 'search' | 'roas'>('all');

  const activeData =
    DASHBOARD_MONTHS.find((m) => m.id === selectedMonthId) ?? DASHBOARD_MONTHS[3];

  // Map curve values (0-100 scale) into SVG polyline coordinates
  const chartWidth = 640;
  const chartHeight = 190;
  const padX = 48;
  const padY = 24;
  const plotW = chartWidth - padX * 2;
  const plotH = chartHeight - padY * 2;

  const toPoints = (values: number[]) =>
    values
      .map((val, idx) => {
        const x = padX + (idx / (values.length - 1)) * plotW;
        const y = padY + plotH - (Math.min(100, Math.max(0, val)) / 100) * plotH;
        return `${x},${y}`;
      })
      .join(' ');

  const getCoords = (values: number[]) =>
    values.map((val, idx) => ({
      x: padX + (idx / (values.length - 1)) * plotW,
      y: padY + plotH - (Math.min(100, Math.max(0, val)) / 100) * plotH,
      value: val,
    }));

  const leadsCoords = getCoords(activeData.leadsCurve);
  const searchCoords = getCoords(activeData.searchCurve);
  const roasCoords = getCoords(activeData.roasCurve);

  return (
    <section className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-slate-500">
              Interactive Demo Dashboard · Sample Illustrative Data Only
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Digital Campaign Performance
            </h2>
            <p className="mt-2 text-base leading-relaxed text-slate-600">
              Monitor campaign activity, performance trends, qualified inquiries, and optimization
              progress through structured analytics and reporting.
            </p>
          </div>

          {/* Interactive cycle selector */}
          <div
            role="tablist"
            aria-label="Campaign optimization cycle months"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
          >
            {DASHBOARD_MONTHS.map((month) => {
              const selected = month.id === selectedMonthId;
              return (
                <button
                  key={month.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedMonthId(month.id)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700 ${
                    selected
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {month.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Attribution Panel */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-white">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-200 px-6 py-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900">
                Multi-Channel Attribution Suite
              </h3>
              <p className="text-xs text-slate-500">
                Active Cycle: <span className="font-medium text-slate-700">{activeData.cycleTitle}</span>
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-500 tabular-nums">
              <span>Blended CPA: <strong className="font-mono text-slate-900">{activeData.blendedCpa}</strong> ({activeData.cpaDelta})</span>
              <span aria-hidden="true">·</span>
              <span>CVR: <strong className="font-mono text-blue-700">{activeData.cvr}</strong></span>
            </div>
          </div>

          {/* 4 KPI Strip */}
          <div className="grid grid-cols-2 divide-x divide-y divide-slate-200 border-b border-slate-200 lg:grid-cols-4 lg:divide-y-0">
            <div className="p-6">
              <p className="text-xs font-medium text-slate-500">Inquiries Managed</p>
              <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
                {activeData.inquiriesManaged}
              </p>
              <p className="mt-1 text-xs text-slate-500">Total monthly volume</p>
            </div>
            <div className="p-6">
              <p className="text-xs font-medium text-slate-500">Qualified Leads</p>
              <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
                {activeData.qualifiedLeads}
                <span className="ml-2 text-xs font-medium text-blue-700">
                  {activeData.qualifiedGrowth}
                </span>
              </p>
              <p className="mt-1 text-xs text-slate-500">Filtered &amp; synced to CRM</p>
            </div>
            <div className="p-6">
              <p className="text-xs font-medium text-slate-500">Strategy Review</p>
              <p className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900">
                {activeData.strategyReview}
              </p>
              <p className="mt-1 text-xs text-slate-500">Executive strategy calls</p>
            </div>
            <div className="p-6">
              <p className="text-xs font-medium text-slate-500">KPI Audits</p>
              <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
                {activeData.kpiAudits}
              </p>
              <p className="mt-1 text-xs text-slate-500">Transparent attribution</p>
            </div>
          </div>

          {/* Velocity Chart & Channel Breakdown */}
          <div className="grid grid-cols-1 divide-y divide-slate-200 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left 7-column SVG trend chart */}
            <div className="p-6 lg:col-span-7">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h4 className="font-display text-sm font-semibold text-slate-900">
                    Lead Acquisition Velocity &amp; Search Trends
                  </h4>
                  <p className="text-xs text-slate-500">
                    Progressive optimization curves across organic and paid channels
                  </p>
                </div>

                {/* Series filter controls */}
                <div className="inline-flex items-center gap-1 rounded-md bg-slate-100 p-1">
                  {(
                    [
                      { id: 'all', label: 'All' },
                      { id: 'leads', label: 'Leads' },
                      { id: 'search', label: 'Search' },
                      { id: 'roas', label: 'ROAS' },
                    ] as const
                  ).map((series) => (
                    <button
                      key={series.id}
                      type="button"
                      onClick={() => setMetricView(series.id)}
                      className={`rounded px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        metricView === series.id
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {series.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 w-full overflow-hidden">
                <svg
                  viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                  className="h-auto w-full"
                  role="img"
                  aria-label="Campaign optimization velocity line chart across four rollout phases"
                >
                  {/* Horizontal baseline grid */}
                  {[0, 25, 50, 75, 100].map((tick) => {
                    const y = padY + plotH - (tick / 100) * plotH;
                    return (
                      <g key={tick}>
                        <line
                          x1={padX}
                          y1={y}
                          x2={chartWidth - padX}
                          y2={y}
                          stroke="#E2E8F0"
                          strokeWidth="1"
                        />
                        <text
                          x={padX - 10}
                          y={y + 4}
                          textAnchor="end"
                          className="fill-slate-400 text-[10px] font-mono"
                        >
                          {tick}
                        </text>
                      </g>
                    );
                  })}

                  {/* Active stage vertical marker */}
                  <line
                    x1={padX + (activeData.activeStageIndex / 3) * plotW}
                    y1={padY}
                    x2={padX + (activeData.activeStageIndex / 3) * plotW}
                    y2={padY + plotH}
                    stroke="#1D4ED8"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />

                  {/* Search series */}
                  {(metricView === 'all' || metricView === 'search') && (
                    <>
                      <polyline
                        fill="none"
                        stroke="#0F172A"
                        strokeWidth="2.25"
                        points={toPoints(activeData.searchCurve)}
                      />
                      {searchCoords.map((pt, i) => (
                        <circle
                          key={`s-${i}`}
                          cx={pt.x}
                          cy={pt.y}
                          r="4"
                          fill="#0F172A"
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                        />
                      ))}
                    </>
                  )}

                  {/* Leads series */}
                  {(metricView === 'all' || metricView === 'leads') && (
                    <>
                      <polyline
                        fill="none"
                        stroke="#1D4ED8"
                        strokeWidth="2.5"
                        points={toPoints(activeData.leadsCurve)}
                      />
                      {leadsCoords.map((pt, i) => (
                        <circle
                          key={`l-${i}`}
                          cx={pt.x}
                          cy={pt.y}
                          r="4.5"
                          fill="#1D4ED8"
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                        />
                      ))}
                    </>
                  )}

                  {/* ROAS index series */}
                  {(metricView === 'all' || metricView === 'roas') && (
                    <>
                      <polyline
                        fill="none"
                        stroke="#64748B"
                        strokeWidth="2"
                        strokeDasharray="5 3"
                        points={toPoints(activeData.roasCurve)}
                      />
                      {roasCoords.map((pt, i) => (
                        <circle
                          key={`r-${i}`}
                          cx={pt.x}
                          cy={pt.y}
                          r="3.5"
                          fill="#64748B"
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                        />
                      ))}
                    </>
                  )}
                </svg>
              </div>

              {/* 4 Stage progression labels */}
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {VELOCITY_STAGES.map((stage, idx) => {
                  const isCurrentOrPast = idx <= activeData.activeStageIndex;
                  return (
                    <button
                      key={stage}
                      type="button"
                      onClick={() => setSelectedMonthId(`m${idx + 1}`)}
                      className={`rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${
                        idx === activeData.activeStageIndex
                          ? 'border-blue-700 bg-blue-50/70 text-slate-900'
                          : isCurrentOrPast
                          ? 'border-slate-200 bg-slate-50 text-slate-700'
                          : 'border-slate-200 bg-white text-slate-400 hover:text-slate-600'
                      }`}
                    >
                      <span className="block font-mono text-[11px] font-medium text-slate-500">
                        Month {idx + 1}
                      </span>
                      <span className="mt-0.5 block text-xs font-semibold leading-snug">
                        {stage}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 5-column channel scorecard */}
            <div className="divide-y divide-slate-200 lg:col-span-5">
              <div className="flex items-center justify-between gap-4 p-5">
                <div>
                  <h4 className="font-display text-sm font-semibold text-slate-900">
                    Google Ads (Search &amp; Display)
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Bidding models &amp; negative query pruning
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                    {activeData.googleAdsRoas}
                  </span>
                  <span className="block text-[11px] text-slate-500">Target ROAS</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 p-5">
                <div>
                  <h4 className="font-display text-sm font-semibold text-slate-900">
                    Organic Search Engine Index
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Top-10 keyword rankings in Google SERP
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                    {activeData.organicKeywords}
                  </span>
                  <span className="block text-[11px] text-slate-500">Target Keywords</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 p-5">
                <div>
                  <h4 className="font-display text-sm font-semibold text-slate-900">
                    Meta Ads (Facebook &amp; Instagram)
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Creative testing &amp; retargeting sequences
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                    {activeData.metaCtr}
                  </span>
                  <span className="block text-[11px] text-slate-500">CTR Velocity</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 p-5">
                <div>
                  <h4 className="font-display text-sm font-semibold text-slate-900">
                    Lifecycle Email Nurture
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Automated drip flows &amp; lead reactivation
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                    {activeData.emailOpenRate}
                  </span>
                  <span className="block text-[11px] text-slate-500">Open Rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
