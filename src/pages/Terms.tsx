import { SEO } from '../components/common/SEO';
import { PageTransition } from '../components/common/MotionPrimitives';
import { PageHero } from '../components/sections/PageHero';

export default function Terms() {
  return (
    <PageTransition>
      <SEO
        title="Terms and Conditions — HostelFlow"
        description="Terms and Conditions governing use of the HostelFlow public marketing website."
        path="/terms-and-conditions"
      />

      <PageHero
        badge="Legal"
        title="Terms and Conditions"
        subtitle="Terms governing access to and use of the HostelFlow marketing website."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-8 px-4 text-sm leading-relaxed text-ink-secondary sm:px-6 sm:text-base lg:px-8">
          <div>
            <h2 className="font-display text-xl font-bold text-ink-primary">
              1. Website Purpose
            </h2>
            <p className="mt-2">
              This website provides product information, feature overviews, and inquiry channels for
              HostelFlow. Sample dashboard previews displayed on this site use illustrative data
              for demonstration purposes only.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-ink-primary">
              2. Service Packages &amp; Availability
            </h2>
            <p className="mt-2">
              HostelFlow software packages and enabled modules are configured per client agreement.
              Specific feature availability, onboarding scope, and commercial terms are confirmed
              directly during consultation.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-ink-primary">
              3. Intellectual Property
            </h2>
            <p className="mt-2">
              All HostelFlow branding, copy, interface designs, and visual assets on this website
              remain the property of HostelFlow and may not be reproduced without permission.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-ink-primary">
              4. SaaS Portal Access
            </h2>
            <p className="mt-2">
              Use of the HostelFlow SaaS application via &ldquo;Sign In&rdquo; or &ldquo;Get
              Started&rdquo; links is subject to your organization&rsquo;s authorized account
              access and applicable service terms.
            </p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
