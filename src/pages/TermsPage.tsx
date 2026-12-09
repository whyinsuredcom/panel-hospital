import { PageMeta } from '../components/PageMeta';
import { SITE_CONFIG } from '../config/site';

export function TermsPage() {
  return (
    <>
      <PageMeta
        title="Terms & Conditions"
        description="Terms governing the use of Panel Hospital health insurance claim assistance and hospital coordination services."
      />

      <section className="bg-navy-900 py-14 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm text-slate-300">
            Scope of claim assistance, insurer authority, and platform terms.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-8 px-4 text-sm leading-relaxed text-slate-700 sm:px-6 sm:text-base lg:px-8">
          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">
              1. Nature of Services
            </h2>
            <p className="mt-2">
              Panel Hospital is an independent Health Insurance Claim Assistance
              and Management platform. Our services cover insurance document
              understanding, pre-authorization and discharge documentation
              coordination, communication follow-ups with hospital TPA desks and
              insurers, and procedural guidance for claim escalations.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">
              2. Not an Insurance Company &amp; No Guaranteed Outcomes
            </h2>
            <p className="mt-2">{SITE_CONFIG.disclaimer}</p>
            <p className="mt-2">
              Submission of an enquiry form on this website initiates a review
              request only and does not represent claim registration with an
              insurance company or approval of any insurance benefit.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">
              3. Accuracy of Information
            </h2>
            <p className="mt-2">
              Users and hospital representatives agree to provide truthful,
              accurate, and complete information and authentic documents. Panel
              Hospital relies on the accuracy of records shared by the user,
              treating hospital, and insurer.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">
              4. Legal Support &amp; Professional Representation
            </h2>
            <p className="mt-2">
              Panel Hospital is not a law firm. Where legal support is requested
              for an eligible insurance claim dispute, legal advice and
              representation are handled independently through qualified legal
              professionals under separate professional engagement terms.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">
              5. Limitation of Liability
            </h2>
            <p className="mt-2">
              While we coordinate diligently across stakeholders, Panel Hospital
              is not liable for insurer claim decisions, policy exclusions,
              deductions, hospital clinical/billing delays, or third-party
              regulatory outcomes.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
