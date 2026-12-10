import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logoTransparent from '../assets/logo-transparent.png';
import { NAV_LINKS } from '../data/siteData';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-[72px] bg-[#12182B]/92 backdrop-blur-md border-b border-[#476B87]/35">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-4 focus:z-50 focus:bg-white focus:text-[#12182B] focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
      >
        Skip to content
      </a>

      <div className="max-w-[1280px] mx-auto h-full px-6 sm:px-10 lg:px-16 flex items-center justify-between gap-6">
        <Link
          to="/"
          aria-label="Euclidean Capital, home"
          className="shrink-0 flex items-center py-2 focus-visible:outline-2 focus-visible:outline-[#749DCB] focus-visible:outline-offset-4"
        >
          <img
            src={logoTransparent}
            alt="Euclidean Capital"
            className="h-7 sm:h-8 w-auto object-contain select-none"
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden md:flex items-center gap-7 lg:gap-9">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => {
                // Keep Insights active when reading a specific research article (/insights/:slug)
                const active =
                  isActive || (item.to === '/insights' && pathname.startsWith('/insights/'));
                return `relative py-2 text-[14.5px] tracking-[0.02em] transition-colors duration-200 ${
                  active ? 'text-white font-medium' : 'text-[#E8EEF5]/85 hover:text-[#749DCB]'
                }`;
              }}
            >
              {({ isActive }) => {
                const active =
                  isActive || (item.to === '/insights' && pathname.startsWith('/insights/'));
                return (
                  <>
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-[#749DCB] transition-transform duration-200 origin-left ${
                        active ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </>
                );
              }}
            </NavLink>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 text-white hover:text-[#749DCB] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-[72px] bottom-0 bg-[#12182B]/98 backdrop-blur-lg border-t border-[#476B87]/35 px-6 py-8 flex flex-col gap-2">
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => {
                  const active =
                    isActive || (item.to === '/insights' && pathname.startsWith('/insights/'));
                  return `py-4 border-b border-white/10 text-lg tracking-wide transition-colors ${
                    active ? 'text-[#749DCB] font-medium' : 'text-white/90'
                  }`;
                }}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
