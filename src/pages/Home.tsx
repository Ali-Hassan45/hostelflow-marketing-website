import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  FileSpreadsheet,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { AppRedirectLink } from '../components/common/ActionLink';
import { Reveal, PageTransition } from '../components/common/MotionPrimitives';
import { DashboardPreview } from '../components/sections/DashboardPreview';
import { ProductShowcase } from '../components/sections/ProductShowcase';
import { CTABanner } from '../components/sections/CTABanner';
import { FAQAccordion } from '../components/common/FAQAccordion';
import { coreFeatures } from '../data/features';
import { homeWorkflowPreview } from '../data/workflow';
import { faqItems } from '../data/faq';

const valueProps = [
  {
    title: 'Replace Paper Registers & Spreadsheets',
    description:
      'Keep student admissions, guardian contacts, and room assignments in one structured system instead of disconnected files.',
    icon: FileSpreadsheet,
  },
  {
    title: 'Prevent Bed & Room Conflicts',
    description:
      'Track exact bed-level occupancy across buildings and floors so staff always know which beds are occupied or vacant.',
    icon: Layers,
  },
  {
    title: 'Simplify Monthly Fee Collection',
    description:
      'Generate clear fee records, track received payments, and spot overdue balances without manual reconciliation.',
    icon: ShieldCheck,
  },
  {
    title: 'Coordinate Staff & Branches',
    description:
      'Give wardens, managers, and accountants role-based access while maintaining centralized oversight across branches.',
    icon: Building2,
  },
];

const businessBenefits = [
  {
    title: 'Organized Student Records',
    description: 'Access complete resident profiles, admission history, and guardian details in seconds.',
  },
  {
    title: 'Better Room Visibility',
    description: 'Monitor room capacities, bed availability, and upcoming vacancies without walking floor to floor.',
  },
  {
    title: 'Easier Fee Tracking',
    description: 'Keep monthly billing, payment logs, and pending dues transparent for owners and staff.',
  },
  {
    title: 'Centralized Hostel Operations',
    description: 'Bring attendance, complaints, maintenance, mess, and laundry workflows into one platform.',
  },
  {
    title: 'Improved Staff Coordination',
    description: 'Assign clear responsibilities and permissions so daily hostel routines run consistently.',
  },
  {
    title: 'Better Business Reporting',
    description: 'Review occupancy, collections, and expense summaries to guide confident operational decisions.',
  },
];

export default function Home() {
  return (
    <PageTransition>
      <SEO
        title="HostelFlow — Smart Hostel Management Software"
        description="Run your hostel smarter and simpler. Manage students, rooms, bed allocations, fees, staff, and daily hostel operations from one unified SaaS platform."
        path="/"
        keywords="Hostel Management Software, Hostel Management System, Hostel Management Software in Pakistan, Student Hostel Management, Hostel Fee Management Software, Room and Bed Management Software"
        includeSchema
      />

      {/* SECTION A: HERO */}
      <section className="relative overflow-hidden bg-midnight pb-20 pt-28 sm:pb-28 sm:pt-36">
        <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
        <div className="pointer-events-none absolute inset-0 bg-grid-dark bg-grid opacity-45" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-teal-accent backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Smart Hostel Management. Simplified.
                </span>
              </Reveal>

              <Reveal delay={0.05}>
                <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
                  Run Your Hostel.{' '}
                  <span className="text-gradient-brand block sm:inline">Smarter. Simpler.</span>
                </h1>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  Manage students, rooms, bed allocations, fees, staff, and daily hostel operations
                  from one powerful platform.
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    to="/features"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-royal px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-royal/30 transition hover:bg-electric focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
                  >
                    Explore Features
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <AppRedirectLink className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric">
                    Sign In
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </AppRedirectLink>

                  <Link
                    to="/demo"
                    className="inline-flex items-center justify-center rounded-xl px-4 py-3.5 text-sm font-semibold text-teal-accent transition hover:bg-white/5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent"
                  >
                    Request a Demo &rarr;
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.15}>
                <DashboardPreview />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: TRUST & VALUE PROPOSITION */}
      <section className="border-b border-slate-200/80 bg-surface-soft py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              Everything Your Hostel Needs. In One Platform.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
              Built for hostel owners and administrators who want reliable structure across
              admissions, room capacity, fee collection, and daily operations.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {valueProps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-royal/10 text-royal">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-ink-primary">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION C: CORE FEATURES (12 MODULES) */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-royal">
                Core Capabilities
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
                Purpose-Built Modules for Modern Hostel Operations
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary sm:text-lg">
                Every core workflow is designed around how student hostels actually operate day to day.
              </p>
            </div>
            <Link
              to="/features"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-surface-soft px-4 py-2.5 text-sm font-semibold text-ink-primary transition hover:border-royal/30 hover:text-royal"
            >
              View All Features
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {coreFeatures.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Reveal key={feature.id} delay={(idx % 4) * 0.04}>
                  <div className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-royal/30 hover:shadow-card-hover">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-deep text-electric transition-colors group-hover:bg-royal group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-medium text-ink-secondary">
                        {feature.category}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-ink-primary">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {feature.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION D: PRODUCT SHOWCASE */}
      <ProductShowcase />

      {/* SECTION E: BENEFITS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-royal">
              Operational Impact
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              Less Manual Work. More Control.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
              Replace repetitive administrative tasks with structured workflows that give owners
              and staff clear visibility.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {businessBenefits.map((benefit, idx) => (
              <Reveal key={benefit.title} delay={(idx % 3) * 0.05}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-slate-200/80 bg-surface-soft/70 p-6">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-accent" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink-primary">
                      {benefit.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION F: HOW IT WORKS PREVIEW */}
      <section className="border-y border-slate-200/80 bg-surface-soft py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-royal">
                Simple Workflow
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
                How HostelFlow Works
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary sm:text-lg">
                A clear, structured process from initial hostel setup to daily operations and reporting.
              </p>
            </div>
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal transition hover:text-navy-deep"
            >
              See Full 7-Step Guide
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:grid-cols-5">
            {homeWorkflowPreview.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.05}>
                <div className="relative flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-card">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-royal/10 font-display text-sm font-bold text-royal">
                    0{item.step}
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-ink-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION G: MULTI-BRANCH MANAGEMENT */}
      <section className="relative overflow-hidden bg-navy-deep py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark bg-grid opacity-35" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <span className="inline-flex items-center rounded-full border border-teal-accent/30 bg-teal-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-accent">
                Multi-Branch Architecture
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Manage Multiple Hostel Branches From One Central Platform
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                Whether you operate two properties in one city or manage hostels across multiple
                campuses, HostelFlow keeps branch operations organized while giving owners a
                unified view of occupancy, collections, and staff activity.
              </p>
              <div className="mt-7 flex flex-wrap gap-3.5">
                <Link
                  to="/solutions"
                  className="inline-flex items-center gap-2 rounded-xl bg-royal px-5 py-3 text-sm font-semibold text-white transition hover:bg-electric"
                >
                  Explore Multi-Branch Solutions
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  {
                    branch: 'Branch A — Main Campus',
                    meta: 'Buildings, rooms, wardens & fees isolated per branch',
                  },
                  {
                    branch: 'Branch B — City Center',
                    meta: 'Independent daily operations with unified owner oversight',
                  },
                  {
                    branch: 'Role-Based Branch Access',
                    meta: 'Managers and wardens see only their assigned branch',
                  },
                  {
                    branch: 'Centralized Reporting',
                    meta: 'Compare occupancy and fee collection across locations',
                  },
                ].map((card) => (
                  <div
                    key={card.branch}
                    className="rounded-2xl border border-white/10 bg-navy-secondary/80 p-5"
                  >
                    <Building2 className="h-5 w-5 text-electric" aria-hidden="true" />
                    <h3 className="mt-3 font-display text-base font-semibold text-white">
                      {card.branch}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{card.meta}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION H: CTA BANNER */}
      <CTABanner />

      {/* SECTION I: FAQ PREVIEW */}
      <section className="bg-surface-soft py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-royal">
              Common Questions
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-base text-ink-secondary">
              Clear answers about HostelFlow capabilities, multi-branch support, and account access.
            </p>
          </Reveal>

          <div className="mt-10">
            <FAQAccordion items={faqItems.slice(0, 5)} />
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/faq"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal transition hover:text-navy-deep"
            >
              View All Frequently Asked Questions
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
