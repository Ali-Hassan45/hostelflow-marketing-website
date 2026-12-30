import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Logo } from '../common/Logo';
import { AppRedirectLink } from '../common/ActionLink';

const centerNavItems = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Security', to: '/security' },
  { label: 'About', to: '/about' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-midnight/92 backdrop-blur-md border-b border-white/10 shadow-lg shadow-midnight/20'
          : 'bg-midnight/50 backdrop-blur-sm border-b border-white/5'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Left: Logo */}
        <Link
          to="/"
          aria-label="HostelFlow Home"
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
        >
          <Logo variant="light" />
        </Link>

        {/* Center: Primary Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {centerNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-electric ${
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Contact, Sign In, Get Started */}
        <div className="hidden lg:flex items-center gap-3">
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-electric ${
                isActive ? 'text-white' : 'text-slate-300 hover:text-white'
              }`
            }
          >
            Contact
          </NavLink>

          <AppRedirectLink
            ariaLabel="Sign in to HostelFlow SaaS"
            className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-all hover:border-white/30 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
          >
            Sign In
          </AppRedirectLink>

          <AppRedirectLink
            ariaLabel="Get started with HostelFlow SaaS"
            className="inline-flex items-center gap-1.5 rounded-lg bg-royal px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-royal/30 transition-all hover:bg-electric focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
          >
            Get Started
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </AppRedirectLink>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 p-2 text-slate-200 transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-electric lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-midnight/98 px-4 pb-6 pt-4 backdrop-blur-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {[...centerNavItems, { label: 'Contact', to: '/contact' }].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-5 sm:grid-cols-2">
            <AppRedirectLink
              ariaLabel="Sign in to HostelFlow SaaS"
              className="flex items-center justify-center rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Sign In
            </AppRedirectLink>
            <AppRedirectLink
              ariaLabel="Get started with HostelFlow SaaS"
              className="flex items-center justify-center gap-1.5 rounded-lg bg-royal px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-electric"
            >
              Get Started
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </AppRedirectLink>
          </div>
        </div>
      )}
    </header>
  );
}
