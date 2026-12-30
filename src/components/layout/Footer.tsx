import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Logo } from '../common/Logo';
import { AppRedirectLink } from '../common/ActionLink';

const productLinks = [
  { label: 'Features', to: '/features' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Demo', to: '/demo' },
];

const companyLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Security', to: '/security' },
  { label: 'Contact', to: '/contact' },
  { label: 'FAQ', to: '/faq' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-midnight text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Intro */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-block rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-electric">
              <Logo variant="light" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Smart Hostel Management. Simplified. A modern SaaS platform built for hostel owners,
              administrators, and multi-branch hostel businesses to streamline daily operations.
            </p>
          </div>

          {/* Column 2: Product */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {productLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {companyLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Account */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Account
            </h3>
            <p className="mt-4 text-sm text-slate-400">
              Already using HostelFlow? Access your workspace directly.
            </p>
            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row lg:flex-col">
              <AppRedirectLink className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-royal px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-electric">
                Get Started
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </AppRedirectLink>
              <AppRedirectLink className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10">
                Sign In
              </AppRedirectLink>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>&copy; {year} HostelFlow. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="transition-colors hover:text-white">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
