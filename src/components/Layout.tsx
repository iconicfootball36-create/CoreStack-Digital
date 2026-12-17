import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/confirmedData';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/team', label: 'Team' },
  { to: '/careers', label: 'Careers' },
] as const;

export function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  const hasSocialLinks =
    Boolean(COMPANY_INFO.socialLinks.linkedin) ||
    Boolean(COMPANY_INFO.socialLinks.x) ||
    Boolean(COMPANY_INFO.socialLinks.github);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#050B24]">
      {/* Skip to content link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0866F5] focus:text-white focus:rounded-lg focus:text-sm focus:font-medium"
      >
        Skip to content
      </a>

      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand mark */}
          <Link
            to="/"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0866F5] rounded-lg"
            aria-label="CoreStack Digital Home"
          >
            <BrandLogo variant="dark" size="sm" />
          </Link>

          {/* Zone 2: Concise single-line text navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0866F5] rounded ${
                    isActive
                      ? 'text-[#0866F5] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#0866F5]'
                      : 'text-slate-600 hover:text-[#050B24]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single primary action button */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#0866F5] hover:bg-[#0654cc] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0866F5] focus-visible:ring-offset-2"
            >
              Contact Us
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#050B24] hover:bg-[#F5F8FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0866F5]"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-6 py-4 shadow-lg">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F5F8FF] text-[#0866F5]'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#050B24]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                className="mt-2 inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-white bg-[#0866F5] hover:bg-[#0654cc] rounded-lg transition-colors"
              >
                Contact Us
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Quiet Corporate Footer */}
      <footer className="bg-[#050B24] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
            <div className="md:col-span-5">
              <BrandLogo variant="light" size="md" />
              <p className="mt-4 text-sm font-medium text-[#168BFF]">
                {COMPANY_INFO.tagline}
              </p>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed max-w-md">
                {COMPANY_INFO.positioning}
              </p>
            </div>

            <div className="md:col-span-2">
              <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase mb-4">
                Company
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link to="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/team" className="hover:text-white transition-colors">
                    Our Team
                  </Link>
                </li>
                <li>
                  <Link to="/careers" className="hover:text-white transition-colors">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase mb-4">
                Products
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link to="/products" className="hover:text-white transition-colors">
                    All Products
                  </Link>
                </li>
                <li>
                  <a
                    href="https://learnora.ai.studio/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Learnora (EdTech)
                  </a>
                </li>
                <li>
                  <Link to="/products#getitdone" className="hover:text-white transition-colors">
                    GetItDone (In Development)
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase mb-4">
                Connect
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    Contact & Enquiries
                  </Link>
                </li>
                <li>
                  {COMPANY_INFO.email ? (
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="hover:text-white transition-colors break-all"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  ) : (
                    <span className="text-slate-400">Official email pending setup</span>
                  )}
                </li>
                {hasSocialLinks && (
                  <li className="pt-1 flex items-center gap-4">
                    {COMPANY_INFO.socialLinks.linkedin && (
                      <a
                        href={COMPANY_INFO.socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors"
                      >
                        LinkedIn
                      </a>
                    )}
                    {COMPANY_INFO.socialLinks.x && (
                      <a
                        href={COMPANY_INFO.socialLinks.x}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors"
                      >
                        X
                      </a>
                    )}
                    {COMPANY_INFO.socialLinks.github && (
                      <a
                        href={COMPANY_INFO.socialLinks.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors"
                      >
                        GitHub
                      </a>
                    )}
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} CoreStack Digital. All rights reserved.</p>
            <p>Product-Led Technology Company</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
