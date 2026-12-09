import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { ServiceIcon } from './ServiceIcon';
import { SERVICES } from '../data/services';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  function cancelScheduledClose() {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  function handleMouseEnterDropdown() {
    cancelScheduledClose();
    setServicesDropdownOpen(true);
  }

  function handleMouseLeaveDropdown() {
    cancelScheduledClose();
    closeTimerRef.current = window.setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 80);
  }

  function handleDropdownBlur(event: FocusEvent<HTMLDivElement>) {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.relatedTarget as Node | null)
    ) {
      setServicesDropdownOpen(false);
    }
  }

  function handleDropdownKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const items = Array.from(
      dropdownRef.current?.querySelectorAll<HTMLAnchorElement>(
        '[role="menuitem"]'
      ) ?? []
    );

    if (event.key === 'Escape') {
      if (servicesDropdownOpen) {
        event.preventDefault();
        setServicesDropdownOpen(false);
        triggerRef.current?.focus();
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!servicesDropdownOpen) {
        setServicesDropdownOpen(true);
        window.requestAnimationFrame(() => items[0]?.focus());
        return;
      }
      const activeIdx = items.indexOf(
        document.activeElement as HTMLAnchorElement
      );
      const nextIdx = activeIdx < 0 ? 0 : (activeIdx + 1) % items.length;
      items[nextIdx]?.focus();
      return;
    }

    if (event.key === 'ArrowUp' && servicesDropdownOpen && items.length > 0) {
      event.preventDefault();
      const activeIdx = items.indexOf(
        document.activeElement as HTMLAnchorElement
      );
      const prevIdx =
        activeIdx <= 0 ? items.length - 1 : activeIdx - 1;
      items[prevIdx]?.focus();
      return;
    }

    if (event.key === 'Home' && servicesDropdownOpen && items.length > 0) {
      event.preventDefault();
      items[0]?.focus();
      return;
    }

    if (event.key === 'End' && servicesDropdownOpen && items.length > 0) {
      event.preventDefault();
      items[items.length - 1]?.focus();
    }
  }

  function handleHowItWorks() {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);

    if (location.pathname === '/') {
      const target = document.getElementById('how-it-works');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/#how-it-works');
  }

  function handleGetClaimAssistance() {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);

    if (location.pathname.startsWith('/services/')) {
      const target = document.getElementById('service-enquiry');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    if (location.pathname === '/') {
      const target = document.getElementById('enquiry-form');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    navigate('/#enquiry-form');
  }

  const isServicesActive = location.pathname.startsWith('/services');

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-2 md:flex"
          aria-label="Primary navigation"
        >
          <Link
            to="/"
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
              location.pathname === '/'
                ? 'bg-teal-50/80 text-teal-700'
                : 'text-slate-700 hover:bg-slate-100/80 hover:text-navy-900'
            }`}
          >
            Home
          </Link>

          {/* Hover + Keyboard Accessible Services Dropdown (zero-gap pt-2 bridge) */}
          <div
            className="relative"
            ref={dropdownRef}
            onMouseEnter={handleMouseEnterDropdown}
            onMouseLeave={handleMouseLeaveDropdown}
            onKeyDown={handleDropdownKeyDown}
            onBlur={handleDropdownBlur}
          >
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setServicesDropdownOpen((prev) => !prev)}
              aria-expanded={servicesDropdownOpen}
              aria-haspopup="menu"
              aria-controls="desktop-services-menu"
              className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                isServicesActive || servicesDropdownOpen
                  ? 'bg-teal-50/80 text-teal-700'
                  : 'text-slate-700 hover:bg-slate-100/80 hover:text-navy-900'
              }`}
            >
              <span>Our Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesDropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              id="desktop-services-menu"
              role="menu"
              aria-label="Our Services"
              aria-hidden={!servicesDropdownOpen}
              className={`absolute left-0 top-full z-50 w-96 pt-2 transition-all duration-200 ease-out ${
                servicesDropdownOpen
                  ? 'visible translate-y-0 opacity-100 pointer-events-auto'
                  : 'invisible -translate-y-1.5 opacity-0 pointer-events-none'
              }`}
            >
              <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-xl ring-1 ring-slate-900/5">
                <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Claim Assistance Services
                </div>
                <div className="space-y-0.5">
                  {SERVICES.map((service) => (
                    <Link
                      key={service.id}
                      to={service.slug}
                      role="menuitem"
                      tabIndex={servicesDropdownOpen ? 0 : -1}
                      onClick={() => setServicesDropdownOpen(false)}
                      className={`group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                        location.pathname === service.slug
                          ? 'bg-teal-50 text-teal-800'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-navy-900'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          location.pathname === service.slug
                            ? 'bg-teal-600 text-white'
                            : 'bg-teal-50 text-teal-700 group-hover:bg-navy-900 group-hover:text-teal-300'
                        }`}
                      >
                        <ServiceIcon
                          name={service.iconName}
                          className="h-4 w-4"
                        />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold">
                          {service.title}
                        </span>
                        <span className="mt-0.5 line-clamp-1 block text-xs text-slate-500">
                          {service.summary}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleHowItWorks}
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100/80 hover:text-navy-900"
          >
            How It Works
          </button>
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden items-center md:flex">
          <button
            type="button"
            onClick={handleGetClaimAssistance}
            className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-navy-800 hover:shadow-md"
          >
            <span>Get Claim Assistance</span>
            <ArrowRight className="h-4 w-4 text-teal-400" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <nav
            className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6"
            aria-label="Mobile navigation"
          >
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl px-3.5 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50"
            >
              Home
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                aria-controls="mobile-services-menu"
                className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50"
              >
                <span>Our Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileServicesOpen && (
                <div id="mobile-services-menu" className="mt-1 space-y-1 pl-4">
                  {SERVICES.map((service) => (
                    <Link
                      key={service.id}
                      to={service.slug}
                      onClick={() => {
                        setMobileServicesOpen(false);
                        setMobileMenuOpen(false);
                      }}
                      className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        location.pathname === service.slug
                          ? 'bg-teal-50 text-teal-800'
                          : 'text-slate-600 hover:bg-teal-50 hover:text-teal-800'
                      }`}
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleHowItWorks}
              className="block w-full rounded-xl px-3.5 py-2.5 text-left text-base font-medium text-slate-800 hover:bg-slate-50"
            >
              How It Works
            </button>

            <div className="pt-3">
              <button
                type="button"
                onClick={handleGetClaimAssistance}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-navy-800"
              >
                <span>Get Claim Assistance</span>
                <ArrowRight className="h-4 w-4 text-teal-400" aria-hidden="true" />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
