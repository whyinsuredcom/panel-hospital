import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, FileText, ShieldAlert } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/services';
import { PageMeta } from '../components/PageMeta';
import { ServiceIcon } from '../components/ServiceIcon';
import { EnquiryForm } from '../components/EnquiryForm';

interface ServiceDetailPageProps {
  serviceId: ServiceItem['id'];
}

export function ServiceDetailPage({ serviceId }: ServiceDetailPageProps) {
  const service = SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0];
  const otherServices = SERVICES.filter((s) => s.id !== service.id);

  function scrollToServiceEnquiry() {
    const el = document.getElementById('service-enquiry');
    el?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      document.getElementById('enquiry-fullName')?.focus();
    }, 350);
  }

  return (
    <>
      <PageMeta title={service.title} description={service.summary} />

      {/* Hero Banner */}
      <section className="bg-navy-900 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/#services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-300 hover:text-teal-200"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Services</span>
          </Link>

          <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/15 text-teal-300 ring-1 ring-teal-400/30">
                  <ServiceIcon name={service.iconName} className="h-6 w-6" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                  Panel Hospital Service {service.code}
                </span>
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {service.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                {service.heroSubtitle}
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={scrollToServiceEnquiry}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-500"
              >
                <span>Get Claim Assistance</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Detail Content */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Primary Column */}
            <div className="space-y-12 lg:col-span-8">
              {/* When Helpful */}
              <div>
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  When This Assistance Is Helpful
                </h2>
                <ul className="mt-5 space-y-3">
                  {service.whoNeedsThis.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm leading-relaxed text-slate-700 sm:text-base"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-700">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What We Assist With */}
              <div>
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  What Panel Hospital Assists With
                </h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {service.whatWeAssistWith.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-900 text-teal-300">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <p className="text-sm leading-relaxed text-slate-700">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coordination Workflow */}
              <div>
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  Coordination Workflow
                </h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {service.processOverview.map((step, index) => (
                    <div
                      key={step.title}
                      className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5"
                    >
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-navy-900 text-xs font-bold text-teal-300">
                        0{index + 1}
                      </span>
                      <h3 className="mt-3 font-display text-base font-bold text-navy-900">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Compliance Disclaimer */}
              <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
                <ShieldAlert
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                  aria-hidden="true"
                />
                <div className="text-xs leading-relaxed text-slate-700 sm:text-sm">
                  <span className="font-semibold text-navy-900">
                    Important Notice:{' '}
                  </span>
                  {service.complianceNote}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="flex items-center gap-2 text-navy-900">
                  <FileText className="h-5 w-5 text-teal-700" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold">
                    Helpful Documents to Keep Ready
                  </h2>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  {service.documentsHelpful.map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600"
                        aria-hidden="true"
                      />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-slate-200 pt-5">
                  <button
                    type="button"
                    onClick={scrollToServiceEnquiry}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
                  >
                    <span>Start Your Enquiry</span>
                    <ArrowRight className="h-4 w-4 text-teal-400" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-base font-bold text-navy-900">
                  Explore Other Services
                </h2>
                <ul className="mt-4 space-y-2">
                  {otherServices.map((item) => (
                    <li key={item.id}>
                      <Link
                        to={item.slug}
                        className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-teal-50 hover:text-teal-800"
                      >
                        <span>{item.title}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Direct Service Enquiry Intake */}
      <section
        id="service-enquiry"
        className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20"
        aria-labelledby="service-enquiry-heading"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="inline-flex items-center rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-800">
              {service.title}
            </span>
            <h2
              id="service-enquiry-heading"
              className="mt-3 font-display text-2xl font-bold text-navy-900 sm:text-3xl"
            >
              Request Assistance for {service.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Share your claim details below and our coordination team will
              review your case confidentially.
            </p>
          </div>

          <EnquiryForm
            key={service.id}
            defaultAssistanceType={service.title}
            heading={`Enquiry: ${service.title}`}
          />
        </div>
      </section>
    </>
  );
}
