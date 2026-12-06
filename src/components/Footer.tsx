import { AppRoute, COMPANY_INFO, PolicyTab } from '../data/agencyData';

interface FooterProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onOpenPolicy: (tab: PolicyTab) => void;
}

export function Footer({ onNavigate, onOpenPolicy }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Entity Info */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-lg font-bold tracking-tight text-slate-900 cursor-pointer"
            >
              {COMPANY_INFO.legalName}
            </button>
            <p className="mt-2 text-sm font-medium text-slate-800">
              Digital Marketing &amp; Online Business Solutions.
            </p>
            <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-slate-600">
              A Wyoming limited liability company operating through {COMPANY_INFO.website}.
              Exclusively remote and electronically delivered digital marketing solutions.
            </p>

            <div className="mt-6">
              <p className="text-xs font-semibold text-slate-900">
                Registered Business Address
              </p>
              <address className="mt-1 not-italic text-xs leading-relaxed text-slate-600">
                30 N Gould Street, Suite R
                <br />
                Sheridan, WY 82801
                <br />
                United States
              </address>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="md:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-slate-900">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-slate-900 cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-slate-900 cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-slate-900 cursor-pointer"
                >
                  Our Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('pricing')}
                  className="hover:text-slate-900 cursor-pointer"
                >
                  Pricing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-slate-900 cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal Pages */}
          <div className="md:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-slate-900">
              Legal Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('privacy')}
                  className="hover:text-slate-900 cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('terms')}
                  className="hover:text-slate-900 cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('delivery-refund')}
                  className="hover:text-slate-900 cursor-pointer"
                >
                  Delivery &amp; Refund Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-slate-900">
              Contact Information
            </h3>
            <dl className="mt-4 space-y-3 text-sm text-slate-600">
              <div>
                <dt className="text-xs text-slate-500">Email</dt>
                <dd>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-medium text-blue-700 hover:underline"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Phone</dt>
                <dd>
                  <a
                    href="tel:+18703398202"
                    className="font-mono text-xs font-medium text-slate-900 hover:underline"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </dd>
              </div>
              <div className="text-xs text-slate-500">
                <p>{COMPANY_INFO.hours}</p>
                <p className="mt-1">{COMPANY_INFO.serviceArea}</p>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 {COMPANY_INFO.legalName}. All Rights Reserved.</p>
          <p>Remote and Electronically Delivered Digital Services · {COMPANY_INFO.website}</p>
        </div>
      </div>
    </footer>
  );
}
