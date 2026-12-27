import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { PageTransition, Reveal } from '../components/common/MotionPrimitives';
import { PageHero } from '../components/sections/PageHero';
import { CTABanner } from '../components/sections/CTABanner';
import { solutionsData } from '../data/solutions';

export default function Solutions() {
  return (
    <PageTransition>
      <SEO
        title="Solutions — HostelFlow for Hostels of Every Size"
        description="Discover how HostelFlow adapts to small hostels, medium-sized hostels, large hostel businesses, and multi-branch hostel operations."
        path="/solutions"
        keywords="Hostel Management System, Multi-Branch Hostel Software, Student Hostel Management, Hostel Operations"
      />

      <PageHero
        badge="Solutions by Scale"
        title="Built to Fit Your Hostel Business at Every Stage"
        subtitle="Whether you operate a single independent hostel or manage multiple branches across cities, HostelFlow adapts to your operational structure."
      />

      <section className="bg-surface-soft py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {solutionsData.map((tier, idx) => {
              const Icon = tier.icon;
              return (
                <Reveal key={tier.id} delay={(idx % 2) * 0.06}>
                  <article className="flex h-full flex-col rounded-3xl border border-slate-200/90 bg-white p-7 shadow-card transition-all hover:shadow-card-hover sm:p-9">
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex items-center rounded-full bg-royal/10 px-3 py-1 text-xs font-semibold text-royal">
                        {tier.badge}
                      </span>
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-deep text-electric">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <h2 className="mt-5 font-display text-2xl font-bold text-ink-primary">
                      {tier.title}
                    </h2>
                    <p className="mt-1.5 text-sm font-medium text-royal">{tier.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                      {tier.description}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2">
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-primary">
                          Ideal For
                        </h3>
                        <ul className="mt-3 space-y-2 text-xs text-ink-secondary sm:text-sm">
                          {tier.idealFor.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-royal" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-primary">
                          Key Capabilities
                        </h3>
                        <ul className="mt-3 space-y-2 text-xs text-ink-secondary sm:text-sm">
                          {tier.capabilities.map((cap) => (
                            <li key={cap} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-accent" aria-hidden="true" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-auto flex flex-wrap items-center gap-4 pt-7">
                      <Link
                        to="/demo"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-navy-deep px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-royal"
                      >
                        Request a Demo
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        to="/pricing"
                        className="text-sm font-semibold text-royal transition hover:text-navy-deep"
                      >
                        View Package Options &rarr;
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTABanner
        title="Not Sure Which Setup Fits Your Property?"
        subtitle="Tell us about your branch count and required modules, and we will recommend the right HostelFlow configuration."
        primaryLabel="Request a Custom Package"
        primaryTo="/demo"
      />
    </PageTransition>
  );
}
