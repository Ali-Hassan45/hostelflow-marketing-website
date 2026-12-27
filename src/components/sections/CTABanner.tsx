import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AppRedirectLink } from '../common/ActionLink';
import { Reveal } from '../common/MotionPrimitives';

interface CTABannerProps {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
}

export function CTABanner({
  title = 'Ready to Simplify Your Hostel Management?',
  subtitle = 'Explore how HostelFlow unifies students, rooms, fees, staff, and multi-branch operations in one reliable platform.',
  primaryLabel = 'Explore HostelFlow',
  primaryTo = '/demo',
  secondaryLabel = 'Sign In',
}: CTABannerProps) {
  return (
    <section className="relative overflow-hidden bg-midnight py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-section-glow" />
      <div className="pointer-events-none absolute inset-0 bg-grid-dark bg-grid opacity-40" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl border border-white/12 bg-gradient-to-br from-navy-deep via-navy-secondary/95 to-navy-deep p-8 text-center shadow-dark-card sm:p-12 lg:p-14">
            <span className="inline-flex items-center rounded-full border border-teal-accent/30 bg-teal-accent/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-accent">
              Smart Hostel Management. Simplified.
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {subtitle}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Link
                to={primaryTo}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-royal px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-royal/25 transition hover:bg-electric sm:w-auto"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <AppRedirectLink className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/10 sm:w-auto">
                {secondaryLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </AppRedirectLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
