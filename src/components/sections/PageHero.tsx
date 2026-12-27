import { ReactNode } from 'react';
import { Reveal } from '../common/MotionPrimitives';

interface PageHeroProps {
  badge: string;
  title: string;
  subtitle: string;
  children?: ReactNode;
}

export function PageHero({ badge, title, subtitle, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-midnight pb-16 pt-28 sm:pb-20 sm:pt-36">
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <div className="pointer-events-none absolute inset-0 bg-grid-dark bg-grid opacity-40" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <span className="inline-flex items-center rounded-full border border-teal-accent/30 bg-teal-accent/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-accent">
            {badge}
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
            {title}
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {subtitle}
          </p>
        </Reveal>
        {children && (
          <Reveal delay={0.15} className="mt-8">
            {children}
          </Reveal>
        )}
      </div>
    </section>
  );
}
