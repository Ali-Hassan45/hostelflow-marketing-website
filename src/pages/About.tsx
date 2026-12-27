import { Link } from 'react-router-dom';
import { ArrowRight, Target, Compass, ShieldCheck, Layers } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { PageTransition, Reveal } from '../components/common/MotionPrimitives';
import { PageHero } from '../components/sections/PageHero';
import { CTABanner } from '../components/sections/CTABanner';

const pillars = [
  {
    title: 'Why HostelFlow Was Developed',
    description:
      'Many hostels still rely on paper registers, fragmented spreadsheets, and manual fee notebooks that break down as occupancy or branch count grows. HostelFlow was built to give hostel operators a dedicated, reliable software foundation.',
    icon: Layers,
  },
  {
    title: 'Problems We Aim to Solve',
    description:
      'Double-booked beds, unrecorded fee payments, scattered guardian records, and lack of daily visibility across staff shifts create unnecessary stress. We bring those workflows into one structured platform.',
    icon: ShieldCheck,
  },
  {
    title: 'Our Vision',
    description:
      'To make modern, enterprise-grade hostel management software accessible to independent hostel owners, large student residences, and multi-branch operators in Pakistan and internationally.',
    icon: Compass,
  },
  {
    title: 'Commitment to Efficiency',
    description:
      'We focus on clarity, practical workflows, and dependable software design—helping hostel teams spend less time on manual administration and more time supporting residents.',
    icon: Target,
  },
];

export default function About() {
  return (
    <PageTransition>
      <SEO
        title="About Us — HostelFlow Smart Hostel Management Software"
        description="Learn why HostelFlow was built, the operational challenges it solves for hostel owners, and our commitment to simplifying hostel management through technology."
        path="/about"
        keywords="About HostelFlow, Hostel Management Software Company, Hostel Technology"
      />

      <PageHero
        badge="About HostelFlow"
        title="Simplifying Hostel Management Through Technology."
        subtitle="HostelFlow is a dedicated SaaS platform designed to replace manual hostel administration with clear, dependable digital workflows."
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              What HostelFlow Is
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
              HostelFlow is a specialized software-as-a-service (SaaS) platform created for hostel
              owners, operators, wardens, and multi-branch hostel businesses. Instead of forcing
              hostel teams to adapt generic spreadsheets or hotel tools, HostelFlow models real
              hostel operations—students, guardian records, buildings, rooms, individual beds,
              monthly fees, daily attendance, complaints, staff permissions, and branch oversight.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl border border-slate-200/90 bg-surface-soft/70 p-6">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-deep text-electric">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-ink-primary">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1} className="mt-12 flex flex-wrap items-center gap-4">
            <Link
              to="/features"
              className="inline-flex items-center gap-2 rounded-xl bg-royal px-6 py-3 text-sm font-semibold text-white transition hover:bg-electric"
            >
              Explore Platform Features
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-ink-primary transition hover:border-royal/40 hover:text-royal"
            >
              Contact Our Team
            </Link>
          </Reveal>
        </div>
      </section>

      <CTABanner />
    </PageTransition>
  );
}
