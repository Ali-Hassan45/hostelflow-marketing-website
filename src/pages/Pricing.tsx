import { Link } from 'react-router-dom';
import { Check, Minus, ArrowRight, ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { AppRedirectLink } from '../components/common/ActionLink';
import { PageTransition, Reveal } from '../components/common/MotionPrimitives';
import { PageHero } from '../components/sections/PageHero';
import { CTABanner } from '../components/sections/CTABanner';
import { pricingTiers, pricingComparison } from '../data/pricing';

function ComparisonCell({ value }: { value: string | boolean }) {
  if (value === true) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-teal-accent/15 text-teal-accent">
        <Check className="h-3.5 w-3.5" aria-label="Included" />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center text-slate-300">
        <Minus className="h-4 w-4" aria-label="Not included" />
      </span>
    );
  }
  return <span className="text-xs font-medium text-ink-primary">{value}</span>;
}

export default function Pricing() {
  return (
    <PageTransition>
      <SEO
        title="Pricing & Packages — HostelFlow Hostel Management Software"
        description="Explore HostelFlow pricing plans: Basic (PKR 2,000/month), Standard (PKR 3,000/month), and Advance (PKR 3,000/month) for hostels of every size."
        path="/pricing"
        keywords="Hostel Management Software Pricing, HostelFlow Pricing, Basic Standard Advance Hostel Software"
      />

      <PageHero
        badge="Simple, Transparent Pricing"
        title="Plans Built for Every Hostel Business"
        subtitle="Choose from Basic, Standard, or Advance plans—or request a tailored configuration for large multi-branch hostel operations."
      />

      {/* Package Cards */}
      <section className="bg-surface-soft py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {pricingTiers.map((tier, idx) => (
              <Reveal key={tier.id} delay={idx * 0.05}>
                <div
                  className={`flex h-full flex-col rounded-3xl border p-7 transition-all sm:p-8 ${
                    tier.highlighted
                      ? 'border-royal/50 bg-navy-deep text-white shadow-dark-card'
                      : 'border-slate-200/90 bg-white text-ink-primary shadow-card'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-2xl font-bold">{tier.name}</h2>
                    {tier.highlighted && (
                      <span className="rounded-full bg-royal/20 px-3 py-0.5 text-xs font-semibold text-electric">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      tier.highlighted ? 'text-slate-300' : 'text-ink-secondary'
                    }`}
                  >
                    {tier.tagline}
                  </p>

                  <div
                    className={`mt-6 border-y py-5 ${
                      tier.highlighted ? 'border-white/10' : 'border-slate-100'
                    }`}
                  >
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                        {tier.priceAmount}
                      </span>
                      <span
                        className={`text-sm font-medium ${
                          tier.highlighted ? 'text-slate-300' : 'text-ink-secondary'
                        }`}
                      >
                        {tier.pricePeriod}
                      </span>
                    </div>
                    <p
                      className={`mt-2 text-xs ${
                        tier.highlighted ? 'text-slate-400' : 'text-ink-secondary'
                      }`}
                    >
                      {tier.billingNote}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            tier.highlighted ? 'text-teal-accent' : 'text-royal'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={tier.highlighted ? 'text-slate-200' : 'text-ink-secondary'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-8">
                    {tier.ctaType === 'app' ? (
                      <AppRedirectLink
                        className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                          tier.highlighted
                            ? 'bg-royal text-white hover:bg-electric'
                            : 'bg-navy-deep text-white hover:bg-royal'
                        }`}
                      >
                        {tier.ctaLabel}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </AppRedirectLink>
                    ) : (
                      <Link
                        to="/demo"
                        className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                          tier.highlighted
                            ? 'bg-royal text-white hover:bg-electric'
                            : 'bg-navy-deep text-white hover:bg-royal'
                        }`}
                      >
                        {tier.ctaLabel}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Custom Package Note */}
          <Reveal className="mt-10">
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal/10 text-royal">
                  <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-ink-primary">
                    Need a Custom Multi-Branch Configuration?
                  </h3>
                  <p className="mt-1 text-sm text-ink-secondary">
                    If you manage multiple hostel complexes or require custom module onboarding,
                    request a walkthrough with our team.
                  </p>
                </div>
              </div>
              <Link
                to="/demo"
                className="shrink-0 rounded-xl border border-royal/30 bg-royal/5 px-4 py-2.5 text-sm font-semibold text-royal transition hover:bg-royal hover:text-white"
              >
                Request a Demo
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              Plan Comparison
            </h2>
            <p className="mt-2.5 text-sm text-ink-secondary sm:text-base">
              Compare capabilities across Basic, Standard, and Advance plans.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 shadow-card">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-surface-soft text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                <tr>
                  <th className="px-6 py-4">Module / Capability</th>
                  <th className="px-4 py-4 text-center">Basic (2,000)</th>
                  <th className="px-4 py-4 text-center text-royal">Standard (3,000)</th>
                  <th className="px-4 py-4 text-center">Advance (3,000)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {pricingComparison.map((row) => (
                  <tr key={row.feature} className="hover:bg-surface-soft/50">
                    <td className="px-6 py-4 font-medium text-ink-primary">{row.feature}</td>
                    <td className="px-4 py-4 text-center">
                      <ComparisonCell value={row.basic} />
                    </td>
                    <td className="px-4 py-4 text-center">
                      <ComparisonCell value={row.standard} />
                    </td>
                    <td className="px-4 py-4 text-center">
                      <ComparisonCell value={row.advance} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <CTABanner
        title="Ready to Get Started with HostelFlow?"
        subtitle="Sign in to launch your HostelFlow workspace or request a live product walkthrough."
        primaryLabel="Request a Demo"
        primaryTo="/demo"
      />
    </PageTransition>
  );
}
