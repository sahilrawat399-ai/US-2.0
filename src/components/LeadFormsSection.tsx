import { CheckCircle2 } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  AUDIT_SERVICE_OPTIONS,
  BUDGET_OPTIONS,
  CONSULTATION_TOPICS,
  GOAL_OPTIONS,
  TIME_WINDOWS,
} from '../data/agencyData';

interface LeadFormsSectionProps {
  preselectedInterest?: string | null;
}

export function LeadFormsSection({ preselectedInterest }: LeadFormsSectionProps) {
  // Opportunity Audit form state
  const [auditName, setAuditName] = useState('');
  const [auditBusiness, setAuditBusiness] = useState('');
  const [auditWebsite, setAuditWebsite] = useState('');
  const [auditEmail, setAuditEmail] = useState('');
  const [auditPhone, setAuditPhone] = useState('');
  const [auditBudget, setAuditBudget] = useState(BUDGET_OPTIONS[1]);
  const [auditGoal, setAuditGoal] = useState(GOAL_OPTIONS[0]);
  const [auditServices, setAuditServices] = useState<string[]>([
    'Search Engine Optimization (SEO)',
  ]);
  const [auditNotes, setAuditNotes] = useState('');
  const [auditError, setAuditError] = useState<string | null>(null);
  const [auditSubmittedRef, setAuditSubmittedRef] = useState<string | null>(null);

  // Strategy Consultation form state
  const [consultName, setConsultName] = useState('');
  const [consultEmail, setConsultEmail] = useState('');
  const [consultWebsite, setConsultWebsite] = useState('');
  const [consultDate, setConsultDate] = useState('');
  const [consultTime, setConsultTime] = useState(TIME_WINDOWS[1]);
  const [consultTopic, setConsultTopic] = useState(CONSULTATION_TOPICS[0]);
  const [consultNotes, setConsultNotes] = useState('');
  const [consultError, setConsultError] = useState<string | null>(null);
  const [consultSubmittedRef, setConsultSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!preselectedInterest) return;
    setAuditSubmittedRef(null);
    setAuditNotes((prev) => {
      const prefix = `Interested in: ${preselectedInterest}`;
      if (prev.includes(prefix)) return prev;
      return prev ? `${prefix}\n${prev}` : prefix;
    });

    const matchedService = AUDIT_SERVICE_OPTIONS.find(
      (opt) =>
        opt.toLowerCase().includes(preselectedInterest.toLowerCase()) ||
        preselectedInterest.toLowerCase().includes(opt.toLowerCase())
    );
    if (matchedService) {
      setAuditServices((prev) =>
        prev.includes(matchedService) ? prev : [...prev, matchedService]
      );
    }
  }, [preselectedInterest]);

  const toggleService = (service: string) => {
    setAuditServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
  };

  const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isValidPhone = (phone: string) => phone.replace(/\D/g, '').length >= 7;

  const handleAuditSubmit = (e: FormEvent) => {
    e.preventDefault();
    setAuditError(null);

    if (!auditName.trim() || !auditBusiness.trim() || !auditWebsite.trim()) {
      setAuditError('Please complete your name, business name, and website URL.');
      return;
    }
    if (!isValidEmail(auditEmail)) {
      setAuditError('Please enter a valid work email address.');
      return;
    }
    if (!isValidPhone(auditPhone)) {
      setAuditError('Please enter a valid phone number with at least 7 digits.');
      return;
    }
    if (auditServices.length === 0) {
      setAuditError('Please select at least one service area for your audit.');
      return;
    }

    const refCode = `USR-${Math.floor(100000 + Math.random() * 900000)}`;
    setAuditSubmittedRef(refCode);
  };

  const handleConsultSubmit = (e: FormEvent) => {
    e.preventDefault();
    setConsultError(null);

    if (!consultName.trim() || !consultWebsite.trim() || !consultDate) {
      setConsultError('Please complete your name, business website, and preferred date.');
      return;
    }
    if (!isValidEmail(consultEmail)) {
      setConsultError('Please enter a valid work email address.');
      return;
    }

    const refCode = `CON-${Math.floor(100000 + Math.random() * 900000)}`;
    setConsultSubmittedRef(refCode);
  };

  return (
    <section
      id="opportunity-audit"
      className="border-b border-slate-200 bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left 7 columns: Complimentary Opportunity Analysis */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 lg:col-span-7">
            <p className="text-xs font-medium text-slate-500">
              Complimentary Opportunity Analysis
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900">
              Discover Your Biggest Marketing Opportunities.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Looking to assess your existing digital presence, search visibility, and marketing
              performance? Request your free marketing audit and receive a customized search gap
              &amp; positioning report.
            </p>

            {auditSubmittedRef ? (
              <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-blue-700"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-xs font-medium text-blue-700">
                      Audit Request Confirmed · Reference {auditSubmittedRef}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                      Your Free Marketing Audit Is Queued
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Thank you, <strong className="text-slate-900">{auditName}</strong>. Our
                      strategists at US REPAIRS LLC will prepare the search gap &amp; positioning
                      audit for <strong className="text-slate-900">{auditBusiness}</strong> ({auditWebsite})
                      and send it to <span className="font-medium">{auditEmail}</span> within 24 business hours.
                    </p>
                    <dl className="mt-4 grid grid-cols-1 gap-2 border-t border-slate-100 pt-4 text-xs text-slate-600 sm:grid-cols-2">
                      <div>
                        <dt className="font-semibold text-slate-900">Target Budget</dt>
                        <dd>{auditBudget}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-900">Primary Objective</dt>
                        <dd>{auditGoal}</dd>
                      </div>
                    </dl>
                    <button
                      type="button"
                      onClick={() => setAuditSubmittedRef(null)}
                      className="mt-6 inline-flex min-h-[40px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                    >
                      Submit Another Audit Request
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleAuditSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="audit-name"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      Full Name <span className="text-blue-700">*</span>
                    </label>
                    <input
                      id="audit-name"
                      type="text"
                      required
                      value={auditName}
                      onChange={(e) => setAuditName(e.target.value)}
                      placeholder="e.g. Sarah Jenkins"
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="audit-business"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      Business Name <span className="text-blue-700">*</span>
                    </label>
                    <input
                      id="audit-business"
                      type="text"
                      required
                      value={auditBusiness}
                      onChange={(e) => setAuditBusiness(e.target.value)}
                      placeholder="e.g. Apex Consulting Group"
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="audit-website"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      Business Website <span className="text-blue-700">*</span>
                    </label>
                    <input
                      id="audit-website"
                      type="url"
                      required
                      value={auditWebsite}
                      onChange={(e) => setAuditWebsite(e.target.value)}
                      placeholder="https://yourcompany.com"
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="audit-email"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      Work Email Address <span className="text-blue-700">*</span>
                    </label>
                    <input
                      id="audit-email"
                      type="email"
                      required
                      value={auditEmail}
                      onChange={(e) => setAuditEmail(e.target.value)}
                      placeholder="sarah@yourcompany.com"
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="audit-phone"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      Phone Number <span className="text-blue-700">*</span>
                    </label>
                    <input
                      id="audit-phone"
                      type="tel"
                      required
                      value={auditPhone}
                      onChange={(e) => setAuditPhone(e.target.value)}
                      placeholder="(555) 234-5678"
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="audit-budget"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      Monthly Marketing Budget
                    </label>
                    <select
                      id="audit-budget"
                      value={auditBudget}
                      onChange={(e) => setAuditBudget(e.target.value)}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="audit-goal"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      Primary Marketing Goal
                    </label>
                    <select
                      id="audit-goal"
                      value={auditGoal}
                      onChange={(e) => setAuditGoal(e.target.value)}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
                    >
                      {GOAL_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-slate-800">
                    Services Interested In
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {AUDIT_SERVICE_OPTIONS.map((service) => {
                      const checked = auditServices.includes(service);
                      return (
                        <label
                          key={service}
                          className={`flex min-h-[40px] cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                            checked
                              ? 'border-blue-700 bg-blue-50/70 text-slate-900'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleService(service)}
                            className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
                          />
                          <span>{service}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="audit-notes"
                    className="block text-xs font-semibold text-slate-800"
                  >
                    Additional Information (Optional)
                  </label>
                  <textarea
                    id="audit-notes"
                    rows={3}
                    value={auditNotes}
                    onChange={(e) => setAuditNotes(e.target.value)}
                    placeholder="Share details on current ad spend, specific competitors, or target markets..."
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
                  />
                </div>

                {auditError && (
                  <p role="alert" className="text-xs font-semibold text-red-700">
                    Error: {auditError}
                  </p>
                )}

                <div>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    Request My Free Audit
                  </button>
                  <p className="mt-3 text-center text-xs text-slate-500">
                    100% Confidential · No Obligation Required · 24-Hour Business Delivery
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right 5 columns: One-on-One Advisory Consultation */}
          <div
            id="strategy-consultation"
            className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5"
          >
            <p className="text-xs font-medium text-slate-500">One-on-One Advisory</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900">
              Let&apos;s Discuss Your Business Growth.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Schedule a strategy consultation to discuss your marketing goals, current challenges,
              and potential opportunities with a dedicated digital strategist.
            </p>

            {consultSubmittedRef ? (
              <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-blue-700"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-xs font-medium text-blue-700">
                      Consultation Requested · {consultSubmittedRef}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                      Strategy Call Request Received
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Thank you, <strong className="text-slate-900">{consultName}</strong>. We have
                      logged your requested slot for{' '}
                      <strong className="text-slate-900">
                        {consultDate} at {consultTime}
                      </strong>{' '}
                      covering <em>{consultTopic}</em>. A calendar invitation will be sent to{' '}
                      <span className="font-medium">{consultEmail}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setConsultSubmittedRef(null)}
                      className="mt-6 inline-flex min-h-[40px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
                    >
                      Schedule Another Time
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConsultSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="consult-name"
                    className="block text-xs font-semibold text-slate-800"
                  >
                    Your Name <span className="text-blue-700">*</span>
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    required
                    value={consultName}
                    onChange={(e) => setConsultName(e.target.value)}
                    placeholder="e.g. David Ross"
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="consult-email"
                    className="block text-xs font-semibold text-slate-800"
                  >
                    Work Email <span className="text-blue-700">*</span>
                  </label>
                  <input
                    id="consult-email"
                    type="email"
                    required
                    value={consultEmail}
                    onChange={(e) => setConsultEmail(e.target.value)}
                    placeholder="david@company.com"
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="consult-website"
                    className="block text-xs font-semibold text-slate-800"
                  >
                    Business Website <span className="text-blue-700">*</span>
                  </label>
                  <input
                    id="consult-website"
                    type="url"
                    required
                    value={consultWebsite}
                    onChange={(e) => setConsultWebsite(e.target.value)}
                    placeholder="https://company.com"
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="consult-date"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      Preferred Date <span className="text-blue-700">*</span>
                    </label>
                    <input
                      id="consult-date"
                      type="date"
                      required
                      value={consultDate}
                      onChange={(e) => setConsultDate(e.target.value)}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="consult-time"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      Preferred Time Window
                    </label>
                    <select
                      id="consult-time"
                      value={consultTime}
                      onChange={(e) => setConsultTime(e.target.value)}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
                    >
                      {TIME_WINDOWS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="consult-topic"
                    className="block text-xs font-semibold text-slate-800"
                  >
                    Consultation Topic
                  </label>
                  <select
                    id="consult-topic"
                    value={consultTopic}
                    onChange={(e) => setConsultTopic(e.target.value)}
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
                  >
                    {CONSULTATION_TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="consult-notes"
                    className="block text-xs font-semibold text-slate-800"
                  >
                    Additional Details or Objectives (Optional)
                  </label>
                  <textarea
                    id="consult-notes"
                    rows={3}
                    value={consultNotes}
                    onChange={(e) => setConsultNotes(e.target.value)}
                    placeholder="Tell us about specific growth targets or existing ad performance..."
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
                  />
                </div>

                {consultError && (
                  <p role="alert" className="text-xs font-semibold text-red-700">
                    Error: {consultError}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                >
                  Book Strategy Consultation
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
