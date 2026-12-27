import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { AppRedirectLink } from '../components/common/ActionLink';
import { PageTransition, Reveal } from '../components/common/MotionPrimitives';
import { PageHero } from '../components/sections/PageHero';
import { CTABanner } from '../components/sections/CTABanner';
import { fullWorkflowSteps } from '../data/workflow';

export default function HowItWorks() {
  return (
    <PageTransition>
      <SEO
        title="How It Works — Step-by-Step Hostel Management Workflow"
        description="See how HostelFlow takes your hostel from initial setup and room configuration to student onboarding, fee tracking, and centralized reporting."
        path="/how-it-works"
        keywords="Hostel Management Workflow, How HostelFlow Works, Room and Bed Allocation Software"
      />

      <PageHero
        badge="7-Step Workflow"
        title="From Setup to Daily Control in Seven Clear Steps"
        subtitle="HostelFlow structures your entire hostel lifecycle—making onboarding, room allocation, fee collection, and reporting straightforward for your team."
      >
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <AppRedirectLink className="inline-flex items-center gap-2 rounded-xl bg-royal px-6 py-3 text-sm font-semibold text-white transition hover:bg-electric">
            Sign In to Your Account
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </AppRedirectLink>
          <Link
            to="/demo"
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Request a Demo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </PageHero>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative space-y-6 before:absolute before:bottom-8 before:left-7 before:top-8 before:hidden before:w-px before:bg-slate-200 sm:before:block">
            {fullWorkflowSteps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.step} delay={idx * 0.04}>
                  <div className="relative flex flex-col gap-5 rounded-2xl border border-slate-200/90 bg-surface-soft/50 p-6 shadow-card sm:flex-row sm:items-start sm:p-7">
                    <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy-deep text-electric shadow-sm">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-md bg-royal/10 px-2.5 py-0.5 font-display text-xs font-bold text-royal">
                          Step 0{item.step}
                        </span>
                        <h2 className="font-display text-xl font-bold text-ink-primary">
                          {item.title}
                        </h2>
                      </div>
                      <p className="mt-2 text-sm font-medium text-ink-primary sm:text-base">
                        {item.description}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to Get Started with HostelFlow?"
        subtitle="Existing customers can sign in directly, or you can schedule a walkthrough for your hostel team."
        primaryLabel="Request a Demo"
        primaryTo="/demo"
      />
    </PageTransition>
  );
}
