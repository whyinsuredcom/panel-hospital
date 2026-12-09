import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, MessageCircle, Phone, ShieldAlert } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/site';
import { SERVICES } from '../data/services';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();
  const whatsappUrl = buildWhatsAppUrl();
  const hasDirectChannels = Boolean(
    SITE_CONFIG.contactEmail || SITE_CONFIG.contactPhone || whatsappUrl
  );

  function goToEnquiry() {
    if (location.pathname.startsWith('/services/')) {
      const el = document.getElementById('service-enquiry');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    if (location.pathname === '/') {
      const el = document.getElementById('enquiry-form');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/#enquiry-form');
  }

  return (
    <footer className="border-t border-slate-200 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo & Short Tagline */}
          <div className="space-y-4">
            <BrandLogo variant="light" showTagline />
            <p className="text-sm font-medium leading-relaxed text-teal-300">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-xs leading-relaxed text-slate-400">
              Independent health insurance claim assistance and hospital
              coordination platform.
            </p>
          </div>

          {/* All Six Services */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Our Services
            </h2>
            <ul className="mt-4 grid gap-2.5 text-sm sm:grid-cols-2">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={service.slug}
                    className="text-slate-300 transition-colors hover:text-teal-300"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Details & CTA */}
          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Claim Assistance
            </h2>
            <div className="mt-4 space-y-3 text-sm">
              {hasDirectChannels ? (
                <ul className="space-y-2.5">
                  {SITE_CONFIG.contactEmail && (
                    <li>
                      <a
                        href={`mailto:${SITE_CONFIG.contactEmail}`}
                        className="inline-flex items-center gap-2 text-slate-200 hover:text-teal-300"
                      >
                        <Mail className="h-4 w-4 text-teal-400" aria-hidden="true" />
                        <span>{SITE_CONFIG.contactEmail}</span>
                      </a>
                    </li>
                  )}
                  {SITE_CONFIG.contactPhone && (
                    <li>
                      <a
                        href={`tel:${SITE_CONFIG.contactPhone}`}
                        className="inline-flex items-center gap-2 text-slate-200 hover:text-teal-300"
                      >
                        <Phone className="h-4 w-4 text-teal-400" aria-hidden="true" />
                        <span>{SITE_CONFIG.contactPhone}</span>
                      </a>
                    </li>
                  )}
                  {whatsappUrl && (
                    <li>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-teal-300 hover:text-teal-200"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>WhatsApp Support</span>
                      </a>
                    </li>
                  )}
                </ul>
              ) : (
                <p className="text-xs leading-relaxed text-slate-400">
                  Submit an enquiry through our online claim intake form for
                  patient assistance or hospital TPA coordination.
                </p>
              )}

              <div className="pt-1">
                <button
                  type="button"
                  onClick={goToEnquiry}
                  className="inline-flex items-center rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-500"
                >
                  Get Claim Assistance
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Compliance Disclaimer */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-navy-900/70 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <ShieldAlert
              className="mt-0.5 h-5 w-5 shrink-0 text-teal-400"
              aria-hidden="true"
            />
            <div className="text-xs leading-relaxed text-slate-300">
              <span className="font-semibold text-white">Disclaimer: </span>
              {SITE_CONFIG.disclaimer} Legal support, where applicable, is
              facilitated through independent qualified legal professionals.
            </div>
          </div>
        </div>

        {/* Bottom Legal Links */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} Panel Hospital. Independent Health
            Insurance Claim Assistance Platform.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
