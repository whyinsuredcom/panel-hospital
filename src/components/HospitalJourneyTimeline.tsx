import { ArrowRight, Check } from 'lucide-react';
import { HOSPITAL_JOURNEY_STEPS } from '../data/services';
import { JourneyStepIcon } from './ServiceIcon';

interface HospitalJourneyTimelineProps {
  onRequestAssistance?: () => void;
}

export function HospitalJourneyTimeline({
  onRequestAssistance,
}: HospitalJourneyTimelineProps) {
  function handleCtaClick() {
    if (onRequestAssistance) {
      onRequestAssistance();
      return;
    }
    const target = document.getElementById('enquiry-form');
    target?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section
      id="claim-journey"
      className="relative overflow-hidden bg-slate-50 py-20 sm:py-24"
      aria-labelledby="hospital-journey-heading"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-800">
            Hospital Admission to Final Claim Settlement
          </span>
          <h2
            id="hospital-journey-heading"
            className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
          >
            Complete Cashless Claim Coordination at Every Stage
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            We align patients, hospital billing desks, TPAs, and insurers from
            choosing the right hospital through final settlement and discharge.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-14">
          {/* Desktop horizontal connecting line */}
          <div
            className="pointer-events-none absolute left-[12%] right-[12%] top-10 hidden h-0.5 bg-gradient-to-r from-navy-200 via-teal-500 to-navy-200 lg:block"
            aria-hidden="true"
          />

          {/* Mobile vertical connecting line */}
          <div
            className="pointer-events-none absolute bottom-8 left-7 top-8 w-0.5 bg-gradient-to-b from-navy-200 via-teal-500 to-navy-200 lg:hidden"
            aria-hidden="true"
          />

          <div className="grid gap-8 lg:grid-cols-4 lg:gap-6">
            {HOSPITAL_JOURNEY_STEPS.map((step, index) => (
              <article
                key={step.stepNumber}
                className="relative flex flex-col pl-16 lg:pl-0"
              >
                <div className="absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-white shadow-md ring-4 ring-slate-50 lg:relative lg:mx-auto lg:h-20 lg:w-20">
                  <JourneyStepIcon
                    name={step.iconName}
                    className="h-6 w-6 text-teal-300 lg:h-8 lg:w-8"
                  />
                  <span className="absolute -bottom-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-teal-600 text-[11px] font-bold text-white ring-2 ring-white">
                    {index + 1}
                  </span>
                </div>

                <div className="flex flex-1 flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md lg:mt-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-navy-50 px-2.5 py-1 text-xs font-bold tracking-wider text-navy-800">
                      {step.stepNumber}
                    </span>
                    <span className="text-xs font-medium text-teal-700">
                      {step.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-navy-900">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                    {step.services.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Timeline Footer CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-navy-100 bg-white p-6 shadow-sm sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-navy-900">
              Planning an admission or awaiting pre-approval / discharge
              clearance?
            </p>
            <p className="mt-1 text-xs text-slate-600">
              We coordinate documentation and insurer follow-ups. Final claim
              approval authority rests solely with your insurance company.
            </p>
          </div>
          <button
            type="button"
            onClick={handleCtaClick}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700"
          >
            <span>Get Claim Assistance</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
