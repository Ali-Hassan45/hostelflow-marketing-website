import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { PageTransition, Reveal } from '../components/common/MotionPrimitives';
import { PageHero } from '../components/sections/PageHero';
import { FAQAccordion } from '../components/common/FAQAccordion';
import { CTABanner } from '../components/sections/CTABanner';
import { faqItems, FAQItem } from '../data/faq';

const categories: ('All' | FAQItem['category'])[] = [
  'All',
  'General',
  'Operations',
  'Financials',
  'Access & Demo',
];

export default function FAQ() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | FAQItem['category']>('All');

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqItems.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, activeCategory]);

  return (
    <PageTransition>
      <SEO
        title="FAQ — HostelFlow Hostel Management Software"
        description="Find answers to common questions about HostelFlow, multi-branch support, student and room management, bed allocation, fee tracking, staff access, and account login."
        path="/faq"
        keywords="HostelFlow FAQ, Hostel Management Software Questions"
      />

      <PageHero
        badge="Frequently Asked Questions"
        title="Answers to Common Questions"
        subtitle="Everything you need to know about HostelFlow’s capabilities, multi-branch support, and getting started."
      />

      <section className="bg-surface-soft py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-card sm:p-5">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-secondary"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search questions (e.g., bed allocation, fees, branches, sign in)..."
                  aria-label="Search frequently asked questions"
                  className="w-full rounded-xl border border-slate-200 bg-surface-soft py-2.5 pl-10 pr-4 text-sm text-ink-primary outline-none transition focus:border-royal focus:bg-white focus:ring-2 focus:ring-royal/20"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                      activeCategory === cat
                        ? 'bg-navy-deep text-white'
                        : 'bg-surface-soft text-ink-secondary hover:bg-slate-200/70 hover:text-ink-primary'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="mt-8">
            {filteredItems.length > 0 ? (
              <FAQAccordion items={filteredItems} />
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
                <p className="font-display text-base font-semibold text-ink-primary">
                  No matching questions found
                </p>
                <p className="mt-1 text-sm text-ink-secondary">
                  Try clearing your search filter or contact us directly for specific questions.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <CTABanner
        title="Still Have Questions?"
        subtitle="Reach out to our team or request a walkthrough to see HostelFlow in detail."
        primaryLabel="Contact Us"
        primaryTo="/contact"
      />
    </PageTransition>
  );
}
