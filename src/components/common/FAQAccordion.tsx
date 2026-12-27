import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { FAQItem } from '../../data/faq';

interface FAQAccordionProps {
  items: FAQItem[];
  dark?: boolean;
}

export function FAQAccordion({ items, dark = false }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`rounded-2xl border transition-colors ${
              dark
                ? isOpen
                  ? 'border-electric/40 bg-navy-secondary/90'
                  : 'border-white/10 bg-navy-deep/80 hover:border-white/20'
                : isOpen
                  ? 'border-royal/30 bg-white shadow-card'
                  : 'border-slate-200/80 bg-white hover:border-slate-300'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-royal rounded-2xl"
            >
              <span
                className={`font-display text-base font-semibold sm:text-lg ${
                  dark ? 'text-white' : 'text-ink-primary'
                }`}
              >
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-royal' : dark ? 'text-slate-400' : 'text-ink-secondary'
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <div
                    className={`border-t px-6 pb-5 pt-3 text-sm leading-relaxed sm:text-base ${
                      dark
                        ? 'border-white/10 text-slate-300'
                        : 'border-slate-100 text-ink-secondary'
                    }`}
                  >
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
