import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { PageTransition, Reveal } from '../components/common/MotionPrimitives';
import { PageHero } from '../components/sections/PageHero';
import { CTABanner } from '../components/sections/CTABanner';
import { featureCategories } from '../data/features';

export default function Features() {
  return (
    <PageTransition>
      <SEO
        title="Features — HostelFlow Hostel Management Software"
        description="Explore HostelFlow features: student records, room and bed allocation, fee invoicing, payment tracking, attendance, staff roles, mess, laundry, and multi-branch management."
        path="/features"
        keywords="Hostel Management Features, Room and Bed Management Software, Hostel Fee Management Software, Student Hostel Management"
      />

      <PageHero
        badge="Platform Capabilities"
        title="Every Module Built for Real Hostel Operations"
        subtitle="From student admissions and bed allocation to fee tracking, daily operations, and multi-branch administration—discover what HostelFlow offers."
      >
        <div className="flex flex-wrap justify-center gap-2">
          {featureCategories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-electric/50 hover:bg-white/10 hover:text-white"
            >
              {cat.title}
            </a>
          ))}
        </div>
      </PageHero>

      <div className="divide-y divide-slate-200/80">
        {featureCategories.map((category, catIdx) => {
          const isSoftBg = catIdx % 2 === 1;
          return (
            <section
              key={category.id}
              id={category.id}
              className={`scroll-mt-24 py-16 sm:py-20 ${isSoftBg ? 'bg-surface-soft' : 'bg-white'}`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <Reveal className="max-w-2xl">
                  <span className="text-xs font-semibold uppercase tracking-wider text-royal">
                    {category.label}
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
                    {category.title}
                  </h2>
                  <p className="mt-2.5 text-base text-ink-secondary">{category.subtitle}</p>
                </Reveal>

                <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
                  {category.items.map((item, itemIdx) => {
                    const Icon = item.icon;
                    return (
                      <Reveal key={item.title} delay={itemIdx * 0.05}>
                        <article className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-royal/30 hover:shadow-card-hover">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-deep text-electric">
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <h3 className="font-display text-lg font-bold text-ink-primary">
                              {item.title}
                            </h3>
                          </div>

                          <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                            {item.description}
                          </p>

                          <div className="mt-4 rounded-xl border border-slate-100 bg-surface-soft p-3.5">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-royal">
                              Business Benefit
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-ink-primary">
                              {item.benefit}
                            </p>
                          </div>

                          <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-ink-secondary">
                            {item.highlights.map((hl) => (
                              <li key={hl} className="flex items-center gap-2">
                                <Check className="h-3.5 w-3.5 shrink-0 text-teal-accent" aria-hidden="true" />
                                <span>{hl}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-auto pt-5">
                            <Link
                              to="/demo"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal transition hover:text-navy-deep"
                            >
                              Request a walkthrough
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                        </article>
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CTABanner
        title="See How These Modules Work Together"
        subtitle="Request a personalized walkthrough or sign in to your existing HostelFlow workspace."
        primaryLabel="Request a Demo"
        primaryTo="/demo"
      />
    </PageTransition>
  );
}
