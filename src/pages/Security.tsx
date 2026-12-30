import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Lock,
  Users,
  Building2,
  FileCheck2,
  Eye,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { AppRedirectLink } from '../components/common/ActionLink';
import { PageTransition, Reveal } from '../components/common/MotionPrimitives';
import { PageHero } from '../components/sections/PageHero';
import { CTABanner } from '../components/sections/CTABanner';

const securityPillars = [
  {
    title: 'Role-Based Access Control (RBAC)',
    description:
      'Owners, branch managers, wardens, and accountants receive permissions scoped strictly to their responsibilities—preventing unauthorized edits to financial or student records.',
    icon: Users,
  },
  {
    title: 'Branch-Level Data Isolation',
    description:
      'Multi-branch hostels keep student directories, room allocations, and fee ledgers cleanly separated per branch while giving owners unified oversight.',
    icon: Building2,
  },
  {
    title: 'Encrypted Connections (HTTPS / TLS)',
    description:
      'All communication between your browser and the HostelFlow platform is transmitted over encrypted HTTPS connections to protect student, guardian, and payment records in transit.',
    icon: Lock,
  },
  {
    title: 'Clear Operational Audit Trail',
    description:
      'Track fee receipts, payment updates, bed allocations, and complaint resolutions with structured records so management can verify every operational change.',
    icon: FileCheck2,
  },
  {
    title: 'Controlled Student & Guardian Privacy',
    description:
      'Sensitive resident identification and guardian emergency contacts are stored in a centralized workspace accessible only to authorized hostel staff.',
    icon: Eye,
  },
  {
    title: 'Dedicated SaaS Authentication Portal',
    description:
      'Sign In and account access are handled directly through the dedicated HostelFlow SaaS application portal rather than storing credentials on public marketing pages.',
    icon: ShieldCheck,
  },
];

const operationalPractices = [
  'Assign separate login accounts to wardens, office staff, and branch managers instead of sharing a single owner password.',
  'Review pending and settled fee records regularly to ensure financial accountability across shifts.',
  'Keep guardian contact details verified during student onboarding for fast emergency communication.',
  'Use branch-specific permissions when expanding to new hostel locations.',
];

export default function Security() {
  return (
    <PageTransition>
      <SEO
        title="Security & Data Protection — HostelFlow"
        description="Learn how HostelFlow protects hostel, student, guardian, and financial records with role-based access control, branch isolation, and encrypted connections."
        path="/security"
        keywords="HostelFlow Security, Hostel Software Data Protection, Role-Based Access Hostel Software"
      />

      <PageHero
        badge="Security & Trust"
        title="Protecting Your Hostel, Student, and Financial Data"
        subtitle="HostelFlow is designed with structured access controls, branch-level separation, and encrypted transport so your team can operate with confidence."
      >
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <AppRedirectLink className="inline-flex items-center gap-2 rounded-xl bg-royal px-6 py-3 text-sm font-semibold text-white transition hover:bg-electric">
            Sign In Securely
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </AppRedirectLink>
          <Link
            to="/privacy-policy"
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Read Privacy Policy
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </PageHero>

      {/* Security Pillars */}
      <section className="bg-surface-soft py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-royal">
              Platform Safeguards
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              Security Built Into Daily Hostel Workflows
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary sm:text-lg">
              Keeping resident records and fee ledgers accurate starts with controlling who can
              view and modify data across your organization.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {securityPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={(idx % 3) * 0.05}>
                  <article className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-deep text-teal-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-ink-primary">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {pillar.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Best Practices for Hostel Teams */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl border border-slate-200 bg-surface-soft/80 p-7 sm:p-10">
              <h2 className="font-display text-2xl font-bold text-ink-primary sm:text-3xl">
                Recommended Operational Practices
              </h2>
              <p className="mt-2 text-sm text-ink-secondary sm:text-base">
                Follow these simple practices inside HostelFlow to keep your hostel records
                protected across daily shifts:
              </p>

              <ul className="mt-6 space-y-3.5">
                {operationalPractices.map((practice) => (
                  <li key={practice} className="flex items-start gap-3 text-sm text-ink-primary sm:text-base">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-accent" aria-hidden="true" />
                    <span>{practice}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-4 border-t border-slate-200 pt-6">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal transition hover:text-navy-deep"
                >
                  Have a security question? Contact our team
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABanner
        title="Run Your Hostel With Structured Control"
        subtitle="Explore our plans or sign in to access your HostelFlow workspace."
        primaryLabel="View Pricing"
        primaryTo="/pricing"
      />
    </PageTransition>
  );
}
