import { Link } from 'react-router-dom';
import { Mail, MessageCircle, ArrowRight, Building2 } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { PageTransition, Reveal } from '../components/common/MotionPrimitives';
import { PageHero } from '../components/sections/PageHero';
import { ContactForm } from '../components/forms/ContactForm';
import { siteConfig, getMailtoHref, getWhatsAppHref } from '../config/site';

export default function Contact() {
  const emailHref = getMailtoHref('HostelFlow Business Inquiry');
  const whatsappHref = getWhatsAppHref('Hello HostelFlow team, I would like to inquire about HostelFlow.');

  return (
    <PageTransition>
      <SEO
        title="Contact Us — HostelFlow Hostel Management Software"
        description="Get in touch with the HostelFlow team for business inquiries, custom package discussions, or product demo requests."
        path="/contact"
        keywords="Contact HostelFlow, Hostel Management Software Inquiry"
      />

      <PageHero
        badge="Contact Us"
        title="Let’s Discuss Your Hostel Operations"
        subtitle="Have questions about packages, multi-branch setup, or specific modules? Reach out to our team using the form or configured channels below."
      />

      <section className="bg-surface-soft py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Info Column */}
            <div className="space-y-6 lg:col-span-5">
              <Reveal>
                <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-card">
                  <h2 className="font-display text-xl font-bold text-ink-primary">
                    Direct Contact Channels
                  </h2>
                  <p className="mt-2 text-sm text-ink-secondary">
                    Reach out directly for business inquiries, onboarding questions, or custom
                    package requests.
                  </p>

                  <div className="mt-6 space-y-4">
                    <div className="flex items-start gap-3.5 rounded-xl border border-slate-100 bg-surface-soft p-4">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-ink-primary">Email Contact</p>
                        {emailHref ? (
                          <a
                            href={emailHref}
                            className="mt-1 inline-block text-sm font-medium text-royal hover:underline"
                          >
                            {siteConfig.contactEmail}
                          </a>
                        ) : (
                          <p className="mt-1 text-xs text-ink-secondary">
                            Not configured yet (set <code>VITE_CONTACT_EMAIL</code> in environment).
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 rounded-xl border border-slate-100 bg-surface-soft p-4">
                      <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-teal-accent" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-ink-primary">WhatsApp Contact</p>
                        {whatsappHref ? (
                          <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 inline-block text-sm font-medium text-royal hover:underline"
                          >
                            Message on WhatsApp ({siteConfig.whatsappNumber})
                          </a>
                        ) : (
                          <p className="mt-1 text-xs text-ink-secondary">
                            Not configured yet (set <code>VITE_WHATSAPP_NUMBER</code> in environment).
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <div className="rounded-2xl border border-white/10 bg-navy-deep p-6 text-white shadow-dark-card">
                  <Building2 className="h-6 w-6 text-teal-accent" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-bold">
                    Looking for a Live Product Walkthrough?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Schedule a dedicated demo tailored to your hostel’s branch count, bed capacity,
                    and operational modules.
                  </p>
                  <Link
                    to="/demo"
                    className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-royal px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-electric"
                  >
                    Go to Demo Request
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Right Contact Form */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-10">
                <h2 className="font-display text-2xl font-bold text-ink-primary">
                  Business Inquiry Form
                </h2>
                <p className="mt-1.5 text-sm text-ink-secondary">
                  Fill out the form below with your details and inquiry.
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
