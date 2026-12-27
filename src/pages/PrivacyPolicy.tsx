import { SEO } from '../components/common/SEO';
import { PageTransition } from '../components/common/MotionPrimitives';
import { PageHero } from '../components/sections/PageHero';

export default function PrivacyPolicy() {
  return (
    <PageTransition>
      <SEO
        title="Privacy Policy — HostelFlow"
        description="Privacy Policy for the HostelFlow public marketing website."
        path="/privacy-policy"
      />

      <PageHero
        badge="Legal"
        title="Privacy Policy"
        subtitle="How information submitted on the HostelFlow marketing website is handled."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-8 px-4 text-sm leading-relaxed text-ink-secondary sm:px-6 sm:text-base lg:px-8">
          <div>
            <h2 className="font-display text-xl font-bold text-ink-primary">1. Scope</h2>
            <p className="mt-2">
              This Privacy Policy applies to the public-facing HostelFlow marketing website. It
              explains how we handle information you voluntarily provide when submitting a demo
              request or business inquiry.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-ink-primary">
              2. Information You Provide
            </h2>
            <p className="mt-2">
              When you fill out our Request a Demo or Contact forms, we collect only the details
              you submit—such as your name, hostel or business name, email address, optional phone
              number, branch count, and message—solely to respond to your inquiry.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-ink-primary">
              3. How We Use Information
            </h2>
            <p className="mt-2">
              Submitted contact information is used exclusively to communicate with you regarding
              HostelFlow product demonstrations, custom package inquiries, and customer support
              requests. We do not sell personal contact details to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-ink-primary">
              4. External SaaS Application
            </h2>
            <p className="mt-2">
              Clicking &ldquo;Sign In&rdquo; or &ldquo;Get Started&rdquo; redirects you to the
              separate HostelFlow SaaS application portal. Account credentials and operational
              hostel data are managed within that application environment rather than on this
              marketing website.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-ink-primary">5. Updates</h2>
            <p className="mt-2">
              We may update this Privacy Policy periodically to reflect operational or legal
              requirements. Any updates will be published on this page.
            </p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
