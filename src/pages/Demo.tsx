import { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  BedDouble,
  CreditCard,
  BarChart3,
  CheckCircle2,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { PageTransition, Reveal } from '../components/common/MotionPrimitives';
import { PageHero } from '../components/sections/PageHero';
import { DemoRequestForm } from '../components/forms/DemoRequestForm';

type DemoModule = 'dashboard' | 'students' | 'rooms' | 'financials' | 'analytics';

const demoModules: {
  id: DemoModule;
  label: string;
  icon: typeof LayoutDashboard;
  headline: string;
  description: string;
  points: string[];
  metrics: { label: string; value: string }[];
}[] = [
  {
    id: 'dashboard',
    label: 'Dashboard Overview',
    icon: LayoutDashboard,
    headline: 'Executive Hostel Overview at a Glance',
    description:
      'See active student counts, room occupancy, available beds, and fee collection progress in one unified view.',
    points: [
      'Real-time occupancy and vacancy indicators',
      'Recent admissions and payment activity feed',
      'Branch switcher for multi-branch operators',
    ],
    metrics: [
      { label: 'Active Students (Sample)', value: '248' },
      { label: 'Room Occupancy (Sample)', value: '91%' },
      { label: 'Available Beds (Sample)', value: '24' },
    ],
  },
  {
    id: 'students',
    label: 'Student Management',
    icon: Users,
    headline: 'Structured Student & Guardian Directory',
    description:
      'Search, filter, and manage student admissions, guardian contact records, and accommodation assignments.',
    points: [
      'Complete resident profile and admission date tracking',
      'Linked guardian and emergency contact details',
      'Status tracking for active and checked-out residents',
    ],
    metrics: [
      { label: 'Profiles Indexed (Sample)', value: '248' },
      { label: 'New Admissions (Sample)', value: '18' },
      { label: 'Guardian Contacts (Sample)', value: '100%' },
    ],
  },
  {
    id: 'rooms',
    label: 'Room Management',
    icon: BedDouble,
    headline: 'Building, Room & Bed-Level Allocation',
    description:
      'Map rooms by building and floor, assign individual beds, and prevent double-booking across shifts.',
    points: [
      'Visual room capacity and bed status tracking',
      'Clean bed transfer and checkout release workflow',
      'Instant filtering for vacant beds',
    ],
    metrics: [
      { label: 'Configured Rooms (Sample)', value: '74' },
      { label: 'Total Beds (Sample)', value: '272' },
      { label: 'Occupied Beds (Sample)', value: '248' },
    ],
  },
  {
    id: 'financials',
    label: 'Financial Management',
    icon: CreditCard,
    headline: 'Fees, Invoices, Payments & Expenses',
    description:
      'Manage monthly fee cycles, record student payments, and track hostel expenses from one ledger.',
    points: [
      'Monthly fee invoice generation and due tracking',
      'Paid, partial, and pending balance visibility',
      'Operational expense logging alongside collections',
    ],
    metrics: [
      { label: 'Collection Rate (Sample)', value: '94.2%' },
      { label: 'Settled Invoices (Sample)', value: '234' },
      { label: 'Pending Invoices (Sample)', value: '14' },
    ],
  },
  {
    id: 'analytics',
    label: 'Analytics & Reports',
    icon: BarChart3,
    headline: 'Actionable Occupancy & Revenue Reports',
    description:
      'Monitor monthly collection trends, occupancy ratios, and branch-level operational performance.',
    points: [
      'Occupancy trend summaries by floor or branch',
      'Monthly fee collection vs. pending dues breakdown',
      'Centralized reporting for hostel owners',
    ],
    metrics: [
      { label: 'Branches Tracked (Sample)', value: '3' },
      { label: 'On-Time Payments (Sample)', value: '91%' },
      { label: 'Open Tickets (Sample)', value: '4' },
    ],
  },
];

export default function Demo() {
  const [selected, setSelected] = useState<DemoModule>('dashboard');
  const current = demoModules.find((m) => m.id === selected) ?? demoModules[0];

  return (
    <PageTransition>
      <SEO
        title="Product Demo — HostelFlow Smart Hostel Management Software"
        description="Explore interactive previews of HostelFlow's dashboard, student management, room allocation, financial tracking, and analytics, or request a live demo."
        path="/demo"
        keywords="HostelFlow Demo, Hostel Management Software Demo, Request Hostel Software Demo"
      />

      <PageHero
        badge="Product Demo"
        title="Explore HostelFlow in Action"
        subtitle="Inspect interactive sample previews of our core modules below, or request a personalized walkthrough tailored to your hostel operations."
      />

      {/* Interactive Module Preview */}
      <section className="bg-navy-deep py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2.5">
            {demoModules.map((mod) => {
              const Icon = mod.icon;
              const isActive = mod.id === selected;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setSelected(mod.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                    isActive
                      ? 'bg-royal text-white shadow-sm shadow-royal/30'
                      : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{mod.label}</span>
                </button>
              );
            })}
          </div>

          <Reveal key={current.id} className="mt-8">
            <div className="rounded-3xl border border-white/15 bg-midnight/90 p-6 shadow-dark-card sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-teal-accent">
                    Interactive Sample Preview
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold text-white">
                    {current.headline}
                  </h2>
                </div>
                <span className="rounded-full border border-teal-accent/30 bg-teal-accent/10 px-3 py-1 text-xs font-medium text-teal-accent">
                  Sample Demonstration Data
                </span>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="text-base leading-relaxed text-slate-300">{current.description}</p>
                  <ul className="mt-5 space-y-3">
                    {current.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-accent" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
                  {current.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-white/10 bg-navy-secondary/75 p-4"
                    >
                      <p className="text-xs text-slate-400">{metric.label}</p>
                      <p className="mt-1 font-display text-2xl font-bold text-white">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Request a Demo Form */}
      <section id="request-demo" className="bg-surface-soft py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-royal">
              Schedule a Walkthrough
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              Request a Personalized Demo
            </h2>
            <p className="mt-3 text-base text-ink-secondary">
              Tell us about your hostel operations and our team will walk you through the relevant
              modules and package options.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mt-10 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-10">
            <DemoRequestForm />
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
