import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { PageTransition } from '../components/common/MotionPrimitives';

export default function NotFound() {
  return (
    <PageTransition>
      <SEO
        title="Page Not Found — HostelFlow"
        description="The requested page could not be found on HostelFlow."
        path="/404"
      />
      <section className="flex min-h-[75vh] items-center justify-center bg-midnight px-4 pt-24 text-center">
        <div className="max-w-md">
          <span className="font-display text-sm font-bold uppercase tracking-widest text-teal-accent">
            404 Error
          </span>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-white sm:text-5xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-base text-slate-300">
            The page you are looking for does not exist or may have been moved.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-royal px-6 py-3 text-sm font-semibold text-white transition hover:bg-electric"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
