import { Link } from 'react-router-dom';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
}

export function BrandLogo({ variant = 'dark', showTagline = false }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <Link
      to="/"
      className="inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg"
      aria-label="Panel Hospital Home"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 shadow-sm ring-1 ring-white/10 transition-transform duration-200 group-hover:scale-[1.03]">
        <svg
          className="h-6 w-6"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M18 5C10.82 5 5 10.82 5 18C5 25.18 10.82 31 18 31C25.18 31 31 25.18 31 18"
            stroke="#14B8A6"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M16 12H20V16H24V20H20V24H16V20H12V16H16V12Z"
            fill="#FFFFFF"
          />
          <circle cx="29" cy="9" r="3" fill="#14B8A6" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${
            isLight ? 'text-white' : 'text-navy-900'
          }`}
        >
          PANEL <span className="text-teal-500">HOSPITAL</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[11px] font-medium tracking-wide ${
              isLight ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            Claim Assistance &amp; Coordination
          </span>
        )}
      </span>
    </Link>
  );
}
