import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { siteConfig } from '../siteConfig';
import { buildWhatsAppUrl } from '../utils/booking';
import { WhatsAppIcon } from './WhatsAppIcon';

const NAV_LINKS = [
  { href: '#pakketten', label: 'Pakketten' },
  { href: '#hoe-het-werkt', label: 'Werkwijze' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    siteConfig.defaultWhatsAppMessage
  );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Monogram + single-line brand wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2 font-[family-name:var(--font-display)] text-sm font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 sm:gap-2.5 sm:text-lg"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-950 font-[family-name:var(--font-display)] text-[11px] font-extrabold tracking-tight text-white shrink-0 sm:h-8 sm:w-8 sm:text-xs"
          >
            {siteConfig.monogram}
          </span>
          <span>{siteConfig.businessName}</span>
        </a>

        {/* Zone 2: Clean single-line desktop nav links */}
        <nav
          aria-label="Hoofdnavigatie"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-slate-950 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Prominent WhatsApp CTA (+ mobile menu toggle on small screens) */}
        <div className="flex items-center gap-1.5 shrink-0 sm:gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-[#15803D] px-2.5 py-2 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#166534] active:scale-[0.99] whitespace-nowrap shrink-0 sm:gap-2 sm:px-4 sm:text-sm"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span>Proefles aanvragen</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Sluit menu' : 'Open navigatiemenu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobiele navigatie" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-800 transition-colors hover:bg-slate-50"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#proefles"
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-800 transition-colors hover:bg-slate-50"
            >
              Proefles aanvragen
            </a>
          </nav>

          <div className="mt-3 border-t border-slate-200/80 pt-3">
            <a
              href={siteConfig.phoneHref}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
            >
              <Phone className="h-4 w-4 text-slate-700" aria-hidden="true" />
              <span>Bel {siteConfig.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
