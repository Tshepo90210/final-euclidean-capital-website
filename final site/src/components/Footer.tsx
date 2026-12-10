import { Link } from 'react-router-dom';
import { FIRM_INFO } from '../data/siteData';

const REGULATORY_LINKS = [
  { label: 'Regulatory links', to: '/contact#fsca' },
  { label: 'Privacy policy', to: '/contact#fais' },
  { label: 'POPIA policy', to: '/contact#popia' },
  { label: 'PAIA section 51 manual', to: '/contact#paia' },
  { label: 'COI policy', to: '/contact#coi' },
  { label: 'Complaints procedure', to: '/contact#complaints' },
];

export function Footer() {
  return (
    <footer className="bg-[#12182B] text-[#AEBDCD] border-t border-[#476B87]/40 py-14 sm:py-16">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_auto_auto] gap-10 lg:gap-16 items-start">
          <div>
            <p className="font-display text-2xl font-normal tracking-[0.04em] uppercase text-white mb-3">
              {FIRM_INFO.legalName}
            </p>
            <address className="not-italic text-sm leading-[1.7] text-[#AEBDCD]">
              {FIRM_INFO.addressLines.map((line, i) => (
                <span key={line}>
                  {line}
                  {i < FIRM_INFO.addressLines.length - 1 && <br />}
                </span>
              ))}
            </address>
          </div>

          <div>
            <p className="text-xs font-medium tracking-[0.1em] uppercase text-white mb-3">
              Direct contact lines
            </p>
            <address className="not-italic text-sm leading-[1.9] flex flex-col">
              {FIRM_INFO.phones.map((p) => (
                <a
                  key={p.href}
                  href={p.href}
                  className="text-[#AEBDCD] underline underline-offset-4 decoration-[#476B87] hover:text-[#749DCB] transition-colors py-0.5"
                >
                  {p.display}
                </a>
              ))}
            </address>
          </div>

          <div>
            <p className="text-xs font-medium tracking-[0.1em] uppercase text-white mb-3">
              Email
            </p>
            <address className="not-italic text-sm leading-[1.9]">
              <a
                href={`mailto:${FIRM_INFO.email}`}
                className="text-[#AEBDCD] underline underline-offset-4 decoration-[#476B87] hover:text-[#749DCB] transition-colors py-0.5"
              >
                {FIRM_INFO.email}
              </a>
            </address>
          </div>
        </div>

        <nav
          aria-label="Regulatory"
          className="mt-10 pt-6 border-t border-white/15 flex flex-wrap gap-x-6 gap-y-3 text-xs tracking-[0.1em] uppercase"
        >
          {REGULATORY_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-[#AEBDCD] hover:text-[#749DCB] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#AEBDCD]/80">
          <span>
            &copy; {FIRM_INFO.year} {FIRM_INFO.legalName}. All rights reserved.
          </span>
          <span>{FIRM_INFO.developerCredit}</span>
        </div>
      </div>
    </footer>
  );
}
