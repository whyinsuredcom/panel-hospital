import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ClipboardCheck,
  HeartHandshake,
  Lock,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { HospitalJourneyTimeline } from '../components/HospitalJourneyTimeline';
import { ServiceIcon } from '../components/ServiceIcon';
import { EnquiryForm } from '../components/EnquiryForm';
import {
  HOW_IT_WORKS_STEPS,
  SERVICES,
  WHY_CHOOSE_BENEFITS,
} from '../data/services';
import { SITE_CONFIG } from '../config/site';

export function HomePage() {
  function scrollToSection(sectionId: string) {
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: 'smooth' });
  }

  function focusEnquiryForm() {
    scrollToSection('enquiry-form');
    window.setTimeout(() => {
      document.getElementById('enquiry-fullName')?.focus();
    }, 350);
  }

  return (
    <>
      <PageMeta
        title="Panel Hospital — Health Insurance Claim Assistance & Coordination"
        description="From Hospital Admission to Final Claim Settlement, We Help You Navigate Every Step of Your Health Insurance Claim."
      />

      {/* 1. PREMIUM HERO SECTION */}
      <section
        id="top"
        className="relative overflow-hidden bg-white pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pt-20"
      >
        <div
          className="pointer-events-none absolute -right-24 top-0 h-[480px] w-[480px] rounded-full bg-teal-50/75 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-navy-100 bg-navy-50/80 px-3.5 py-1.5 text-xs font-semibold text-navy-800">
                <ShieldCheck
                  className="h-4 w-4 text-teal-600"
                  aria-hidden="true"
                />
                <span>Health Insurance Claim Assistance &amp; Coordination</span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                Your Claim Journey, Our Responsibility.
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                From Hospital Admission to Final Claim Settlement, We Help You
                Navigate Every Step of Your Health Insurance Claim.
              </p>

              <p className="mt-3 text-sm font-medium text-teal-800">
                {SITE_CONFIG.tagline}
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => scrollToSection('enquiry-form')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-navy-800 hover:shadow-md"
                >
                  <span>Get Claim Assistance</span>
                  <ArrowRight
                    className="h-4 w-4 text-teal-400"
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('services')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-300 hover:bg-slate-50"
                >
                  <span>Explore Our Services</span>
                </button>
              </div>

              {/* Instant Value Clarity Strip */}
              <div className="mt-10 border-t border-slate-200/80 pt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  End-to-End Coordination Across
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    'Patients & Families',
                    'Hospitals & Billing',
                    'Hospital TPA Desks',
                    'Insurance Companies',
                    'Grievance Authorities',
                  ].map((stakeholder) => (
                    <span
                      key={stakeholder}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-teal-600"
                        aria-hidden="true"
                      />
                      {stakeholder}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-xl shadow-navy-900/10">
                  <img
                    src="/images/hero-coordination.jpg"
                    alt="Panel Hospital care coordinator helping a patient and family navigate health insurance claim paperwork"
                    width={1200}
                    height={800}
                    className="h-[320px] w-full object-cover object-center sm:h-[430px]"
                  />
                </div>

                {/* Four-phase summary card */}
                <div className="mt-4 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-lg backdrop-blur-sm sm:absolute sm:-bottom-6 sm:left-5 sm:right-5 sm:mt-0">
                  <div className="grid grid-cols-2 gap-3 text-center sm:grid-cols-4 sm:divide-x sm:divide-slate-200">
                    <div className="px-1">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                        01. Hospital
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-slate-700">
                        Network &amp; Policy Fit
                      </div>
                    </div>
                    <div className="px-1">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-navy-900">
                        02. Pre-Approval
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-slate-700">
                        TPA &amp; Pre-Auth Support
                      </div>
                    </div>
                    <div className="px-1">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                        03. Follow-up
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-slate-700">
                        Queries &amp; Enhancements
                      </div>
                    </div>
                    <div className="px-1">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-navy-900">
                        04. Settlement
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-slate-700">
                        Final Discharge Support
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HOSPITAL ADMISSION TO FINAL CLAIM SETTLEMENT JOURNEY */}
      <HospitalJourneyTimeline
        onRequestAssistance={() => scrollToSection('enquiry-form')}
      />

      {/* 3. ALL SIX SERVICES (NAVIGATING TO RESPECTIVE DETAIL PAGES) */}
      <section
        id="services"
        className="bg-white py-20 sm:py-24"
        aria-labelledby="services-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-navy-100 bg-navy-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy-800">
              Our Services
            </span>
            <h2
              id="services-heading"
              className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
            >
              Complete Health Insurance Claim Assistance Under One Roof
            </h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              Explore each specialized claim assistance service to see required
              documents, coordination steps, and support scope.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition-colors group-hover:bg-navy-900 group-hover:text-teal-300">
                    <ServiceIcon name={service.iconName} className="h-6 w-6" />
                  </div>
                  <span className="font-display text-xs font-bold tracking-wider text-slate-400">
                    {service.code}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold leading-snug text-navy-900">
                  <Link
                    to={service.slug}
                    className="transition-colors hover:text-teal-700"
                  >
                    {service.title}
                  </Link>
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                  {service.summary}
                </p>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <Link
                    to={service.slug}
                    className="inline-flex w-full items-center justify-between rounded-xl bg-teal-50 px-4 py-2.5 text-sm font-semibold text-teal-800 transition-colors hover:bg-teal-600 hover:text-white"
                  >
                    <span>View Service Details</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section
        id="how-it-works"
        className="bg-slate-50 py-20 sm:py-24"
        aria-labelledby="how-it-works-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-navy-100 bg-navy-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy-800">
              How It Works
            </span>
            <h2
              id="how-it-works-heading"
              className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
            >
              A Simple Five-Step Coordination Journey
            </h2>
            <p className="mt-4 text-base text-slate-600">
              Clear, documented assistance from your initial enquiry through the
              insurer&apos;s final review.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 font-display text-sm font-bold text-teal-300">
                  {item.step}
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-10 flex max-w-4xl items-start gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
            <ShieldAlert
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
              aria-hidden="true"
            />
            <p>
              <strong className="font-semibold text-navy-900">
                Important Note on Claim Decisions:{' '}
              </strong>
              {SITE_CONFIG.disclaimer}
            </p>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE PANEL HOSPITAL */}
      <section
        id="why-choose"
        className="bg-white py-20 sm:py-24"
        aria-labelledby="why-choose-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-800">
                Why Choose Panel Hospital
              </span>
              <h2
                id="why-choose-heading"
                className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
              >
                Built for Clarity, Coordination, and Patient Peace of Mind
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Hospitalization and claim disputes are stressful enough without
                administrative confusion. We focus on dependable, transparent
                process support rather than inflated promises.
              </p>

              <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <img
                  src="/images/hospital-tpa-desk.jpg"
                  alt="Healthcare coordination specialists organizing hospital TPA and insurance claim files"
                  width={1200}
                  height={675}
                  loading="lazy"
                  className="h-56 w-full object-cover"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {WHY_CHOOSE_BENEFITS.map((benefit, idx) => {
                const icons = [
                  ClipboardCheck,
                  Building2,
                  CheckCircle2,
                  ShieldCheck,
                  HeartHandshake,
                  UserCheck,
                ];
                const Icon = icons[idx % icons.length];
                return (
                  <div
                    key={benefit.title}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-navy-900 shadow-xs">
                      <Icon
                        className="h-5 w-5 text-teal-700"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-navy-900">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. FINAL CTA & CLAIM ASSISTANCE INTAKE */}
      <section
        id="enquiry-form"
        className="relative overflow-hidden bg-navy-900 py-20 sm:py-24"
        aria-labelledby="final-cta-heading"
      >
        <div
          className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {/* Final Call to Action Copy */}
            <div className="text-white lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-300">
                Get Claim Assistance
              </span>

              <h2
                id="final-cta-heading"
                className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]"
              >
                Don&apos;t Navigate Your Insurance Claim Alone.
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                Get professional assistance with your health insurance claim
                journey — from admission pre-approval and TPA follow-ups to
                discharge settlement or dispute escalation.
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={focusEnquiryForm}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-500"
                >
                  <span>Get Claim Assistance</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-10 space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-teal-300">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  <span>Private &amp; Confidential Claim Intake</span>
                </div>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal-400"
                      aria-hidden="true"
                    />
                    <span>
                      Dedicated coordination for patients, families, and
                      hospital TPA representatives.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal-400"
                      aria-hidden="true"
                    />
                    <span>
                      Optional policy or claim documents are stored privately
                      and never exposed publicly.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal-400"
                      aria-hidden="true"
                    />
                    <span>
                      Unique enquiry reference confirmation upon verified
                      submission.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Functional Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
