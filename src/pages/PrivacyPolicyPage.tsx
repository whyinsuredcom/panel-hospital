import { PageMeta } from '../components/PageMeta';

export function PrivacyPolicyPage() {
  return (
    <>
      <PageMeta
        title="Privacy Policy"
        description="How Panel Hospital collects, protects, and handles patient, hospital, and insurance claim documentation."
      />

      <section className="bg-navy-900 py-14 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-slate-300">
            Commitment to confidentiality, data minimization, and private
            document handling.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-8 px-4 text-sm leading-relaxed text-slate-700 sm:px-6 sm:text-base lg:px-8">
          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">
              1. Scope &amp; Purpose
            </h2>
            <p className="mt-2">
              Panel Hospital is an independent health insurance claim assistance
              and coordination platform. This Privacy Policy explains how we
              collect, store, use, and protect information submitted by patients,
              caregivers, and hospital representatives through our website.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">
              2. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit an enquiry, we collect only the information
              necessary to review and coordinate your request:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>
                Contact information: full name, mobile number, email address, and
                your role (Patient, Hospital Representative, or Other).
              </li>
              <li>
                Claim context: type of assistance requested, insurance company or
                TPA name, hospital name, current claim stage, and brief summary.
              </li>
              <li>
                Optional uploaded documents: policy schedules, pre-authorization
                letters, or insurer communications you choose to attach.
              </li>
            </ul>
            <p className="mt-3">
              We ask visitors not to upload unnecessary sensitive medical records
              beyond what is directly required for claim coordination.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">
              3. How We Use Information
            </h2>
            <p className="mt-2">
              Submitted information is used solely to review your claim enquiry,
              coordinate documentation and follow-ups with relevant hospital TPA
              departments or insurers upon your request, and communicate status
              updates to you. We do not sell, rent, or publish customer contact
              details or claim documents.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">
              4. Document Storage &amp; Access Controls
            </h2>
            <p className="mt-2">
              Uploaded files are validated for permitted formats (PDF, JPG, PNG,
              WEBP) and size limits, transmitted over encrypted HTTPS
              connections, and stored privately outside public web directories.
              Uploaded medical or policy documents are never made publicly
              accessible via open URLs.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">
              5. Consent &amp; Retention
            </h2>
            <p className="mt-2">
              Enquiries are processed only after explicit privacy consent on our
              enquiry form. Information is retained only as long as reasonably
              required for active claim coordination, legal compliance, or
              audit-trail integrity. You may request review or deletion of your
              enquiry records by submitting a request through our homepage
              enquiry form.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
