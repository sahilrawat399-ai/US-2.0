import { ArrowLeft } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { AboutIdentitySection } from './components/AboutIdentitySection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LeadFormsSection } from './components/LeadFormsSection';
import { MethodologyAccountabilitySection } from './components/MethodologyAccountabilitySection';
import { PerformanceDashboard } from './components/PerformanceDashboard';
import { PoliciesPage } from './components/PoliciesPage';
import { PricingSection } from './components/PricingSection';
import { ServicesSection } from './components/ServicesSection';
import { AppRoute, COMPANY_INFO, PolicyTab } from './data/agencyData';

function parseHashRoute(): { route: AppRoute; policyTab: PolicyTab } {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'privacy-policy' || hash === 'policies/privacy') {
    return { route: 'policies', policyTab: 'privacy' };
  }
  if (hash === 'terms' || hash === 'terms-and-conditions' || hash === 'policies/terms') {
    return { route: 'policies', policyTab: 'terms' };
  }
  if (hash === 'refund-policy' || hash === 'policies/delivery-refund') {
    return { route: 'policies', policyTab: 'delivery-refund' };
  }
  if (hash === 'policies') {
    return { route: 'policies', policyTab: 'privacy' };
  }
  if (hash === 'services') return { route: 'services', policyTab: 'privacy' };
  if (hash === 'about') return { route: 'about', policyTab: 'privacy' };
  if (hash === 'pricing') return { route: 'pricing', policyTab: 'privacy' };
  if (hash === 'contact') return { route: 'contact', policyTab: 'privacy' };
  return { route: 'home', policyTab: 'privacy' };
}

export default function App() {
  const initial = parseHashRoute();
  const [route, setRoute] = useState<AppRoute>(initial.route);
  const [policyTab, setPolicyTab] = useState<PolicyTab>(initial.policyTab);
  const [preselectedInterest, setPreselectedInterest] = useState<string | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setRoute(parsed.route);
      setPolicyTab(parsed.policyTab);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback((nextRoute: AppRoute, sectionId?: string) => {
    setRoute(nextRoute);
    const targetHash = nextRoute === 'home' ? '' : `#/${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash || '#');
    }

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openPolicy = useCallback((tab: PolicyTab) => {
    setPolicyTab(tab);
    setRoute('policies');
    const hashMap: Record<PolicyTab, string> = {
      privacy: '#/privacy-policy',
      terms: '#/terms',
      'delivery-refund': '#/refund-policy',
    };
    window.history.pushState(null, '', hashMap[tab]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectQuote = useCallback(
    (interest: string) => {
      setPreselectedInterest(interest);
      if (route === 'services' || route === 'pricing' || route === 'contact') {
        const el = document.getElementById('opportunity-audit');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      navigateTo('home', 'opportunity-audit');
    },
    [navigateTo, route]
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header currentRoute={route} onNavigate={navigateTo} />

      {route === 'home' && (
        <main className="flex-1">
          <HeroSection
            onRequestAudit={() => navigateTo('home', 'opportunity-audit')}
            onBookConsultation={() => navigateTo('home', 'strategy-consultation')}
          />

          <PerformanceDashboard />

          <ServicesSection
            onSelectServiceQuote={handleSelectQuote}
            onExploreServicesPage={() => navigateTo('services')}
          />

          <AboutIdentitySection
            onReadCompanyStory={() => navigateTo('about')}
            onViewPricing={() => navigateTo('pricing')}
          />

          <MethodologyAccountabilitySection
            onExplorePricing={() => navigateTo('pricing')}
            onRequestWalkthrough={() => navigateTo('home', 'strategy-consultation')}
            onAboutAgency={() => navigateTo('about')}
          />

          <PricingSection onSelectTierQuote={handleSelectQuote} />

          <LeadFormsSection preselectedInterest={preselectedInterest} />

          <FaqSection
            onReadAbout={() => navigateTo('about')}
            onOpenPolicies={() => openPolicy('privacy')}
            onGetConsultation={() => navigateTo('home', 'opportunity-audit')}
            onScheduleDiscovery={() => navigateTo('home', 'strategy-consultation')}
          />
        </main>
      )}

      {route === 'services' && (
        <main className="flex-1">
          <div className="border-b border-slate-200 bg-slate-50 py-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="inline-flex min-h-[36px] items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back to Overview
              </button>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900">
                Remote Digital Marketing Services
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                Detailed deliverables, transparent USD pricing, and remote electronic execution by{' '}
                {COMPANY_INFO.legalName} ({COMPANY_INFO.website}).
              </p>
            </div>
          </div>
          <ServicesSection
            isDedicatedPage
            onSelectServiceQuote={handleSelectQuote}
          />
          <LeadFormsSection preselectedInterest={preselectedInterest} />
        </main>
      )}

      {route === 'about' && (
        <main className="flex-1">
          <div className="border-b border-slate-200 bg-white py-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="inline-flex min-h-[36px] items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back to Overview
              </button>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900">
                About US REPAIRS LLC &amp; Leadership
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                Founded by {COMPANY_INFO.founder} and registered in Wyoming, United States —
                operating {COMPANY_INFO.website} exclusively for remote digital presence repair
                and performance marketing.
              </p>
            </div>
          </div>
          <AboutIdentitySection
            isDedicatedPage
            onViewPricing={() => navigateTo('pricing')}
          />
          <MethodologyAccountabilitySection
            onExplorePricing={() => navigateTo('pricing')}
            onRequestWalkthrough={() => navigateTo('contact')}
            onAboutAgency={() => navigateTo('about')}
          />
        </main>
      )}

      {route === 'pricing' && (
        <main className="flex-1">
          <div className="border-b border-slate-200 bg-white py-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="inline-flex min-h-[36px] items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back to Overview
              </button>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900">
                Transparent USD Marketing Retainers
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                Month-to-month packages with written scope confirmation prior to purchase.
              </p>
            </div>
          </div>
          <PricingSection onSelectTierQuote={handleSelectQuote} />
          <LeadFormsSection preselectedInterest={preselectedInterest} />
        </main>
      )}

      {route === 'policies' && (
        <PoliciesPage
          activeTab={policyTab}
          onSelectTab={openPolicy}
          onBackHome={() => navigateTo('home')}
          onContactSupport={() => navigateTo('contact')}
        />
      )}

      {route === 'contact' && (
        <main className="flex-1">
          <div className="border-b border-slate-200 bg-slate-50 py-10">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="inline-flex min-h-[36px] items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back to Overview
              </button>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900">
                Contact US REPAIRS LLC
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                Direct remote specialist support during {COMPANY_INFO.hours}. Email{' '}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="font-semibold text-blue-700 hover:underline"
                >
                  {COMPANY_INFO.email}
                </a>{' '}
                or call <span className="font-mono font-medium">{COMPANY_INFO.phone}</span>.
              </p>
            </div>
          </div>
          <LeadFormsSection preselectedInterest={preselectedInterest} />
          <FaqSection
            onReadAbout={() => navigateTo('about')}
            onOpenPolicies={() => openPolicy('privacy')}
            onGetConsultation={() => navigateTo('contact', 'opportunity-audit')}
            onScheduleDiscovery={() => navigateTo('contact', 'strategy-consultation')}
          />
        </main>
      )}

      <Footer onNavigate={navigateTo} onOpenPolicy={openPolicy} />
    </div>
  );
}
