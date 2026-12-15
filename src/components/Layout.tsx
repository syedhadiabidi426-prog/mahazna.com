import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Clock,
  Earth,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  COMPANY,
  FOOTER_LINKS,
  MAIN_NAV,
  WHATSAPP_DEFAULT_URL,
} from '../data/mahaznaData';
import { BrandMark } from './BrandMark';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Navbar() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const isActive = (href: string) => {
    const clean = pathname === '/' ? '/' : pathname.replace(/\/$/, '');
    return href === '/' ? clean === '/' : clean.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0A0B10]/92 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:h-[76px] sm:px-6 lg:gap-6 lg:px-8 xl:gap-8"
        aria-label="Main navigation"
      >
        {/* Zone 1: Brand wordmark */}
        <Link
          to="/"
          aria-label="Mahazna International home"
          onClick={() => setMobileOpen(false)}
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B7DF8]"
        >
          <BrandMark />
        </Link>

        {/* Zone 2: Clean centered single-line links */}
        <ul className="hidden items-center gap-5 lg:flex xl:gap-7">
          {MAIN_NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className={`relative py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B7DF8] xl:text-[13.5px] ${
                    active ? 'font-semibold text-white' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-[#8B7DF8]"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Zone 3: Primary CTA + Mobile/Tablet toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden rounded-full border border-white/25 bg-white/[0.06] px-5 py-2 text-[13px] font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white hover:text-[#0A0B10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:inline-flex xl:px-6 xl:text-[13.5px]"
          >
            Contact Us
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:bg-white/15 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-white/10 bg-[#0A0B10] px-4 pb-6 pt-3 sm:px-6 lg:hidden"
          >
            <ul className="divide-y divide-white/10">
              {MAIN_NAV.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[46px] items-center justify-between py-2.5 text-sm font-medium ${
                        active ? 'font-semibold text-[#8B7DF8]' : 'text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-4 flex min-h-[46px] w-full items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0A0B10] transition-colors hover:bg-[#8B7DF8] hover:text-white"
            >
              Contact Us
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0A0B10] text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="md:col-span-2 lg:col-span-5">
            <Link to="/" aria-label="Mahazna International home" className="inline-block">
              <BrandMark size="lg" />
            </Link>
            <p className="mt-6 max-w-md font-display text-lg font-semibold leading-snug text-white sm:text-xl">
              {COMPANY.tagline}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65">
              {COMPANY.footerAbout}
            </p>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#8B7DF8]">
              FBR &amp; Pakistan Single Window (PSW) Registered
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Quick Links
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-white/70 transition-colors duration-150 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/team"
                  className="text-white/70 transition-colors duration-150 hover:text-white"
                >
                  Our Team
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Contact
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8B7DF8]" aria-hidden="true" />
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8B7DF8]" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="break-all transition-colors hover:text-white sm:break-normal"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8B7DF8]" aria-hidden="true" />
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="tabular-nums transition-colors hover:text-white"
                >
                  {COMPANY.phone} (Phone / WhatsApp)
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8B7DF8]" aria-hidden="true" />
                <span>{COMPANY.hours}</span>
              </li>
              <li className="flex items-start gap-3">
                <Earth className="mt-0.5 h-4 w-4 shrink-0 text-[#8B7DF8]" aria-hidden="true" />
                <a
                  href={COMPANY.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {COMPANY.web}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/60 sm:mt-14 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <a
            href={WHATSAPP_DEFAULT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#0A0B10] whitespace-nowrap shrink-0 transition-colors hover:bg-[#25D366] hover:text-white sm:w-auto"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span className="tabular-nums">WhatsApp Trade Desk: {COMPANY.phone}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  const url = `${COMPANY.whatsapp}?text=${encodeURIComponent(
    'Hello Mahazna International, I would like to make an inquiry.'
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl ring-2 ring-white/90 transition-transform duration-150 hover:scale-105 hover:bg-[#1EBE5D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111318]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
