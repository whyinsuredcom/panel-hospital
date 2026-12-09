import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found"
        description="The requested Panel Hospital page could not be found."
      />
      <section className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4 py-20">
        <div className="max-w-md text-center">
          <p className="font-display text-sm font-bold uppercase tracking-wider text-teal-700">
            404 — Page Not Found
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-navy-900">
            We couldn&apos;t find that page.
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            Return to the Panel Hospital homepage or explore our dedicated claim
            assistance service pages.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return Home</span>
            </Link>
            <Link
              to="/#enquiry-form"
              className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy-900 hover:bg-slate-50"
            >
              Get Claim Assistance
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
