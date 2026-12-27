import { Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../siteConfig';
import { buildWhatsAppUrl } from '../utils/booking';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    siteConfig.defaultWhatsAppMessage
  );

  const locationParts = [
    siteConfig.address,
    siteConfig.cbrCode,
    siteConfig.kvkNumber,
  ].filter(Boolean);

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Business info */}
          <div className="lg:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight text-white"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white font-[family-name:var(--font-display)] text-xs font-extrabold tracking-tight text-slate-950 shrink-0"
              >
                {siteConfig.monogram}
              </span>
              <span>{siteConfig.businessName}</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
              Persoonlijke, betrouwbare rijlessen in {siteConfig.serviceAreas}.
              Moderne schakel- en automaatlesauto’s met een vaste instructeur.
            </p>
            {locationParts.length > 0 && (
              <div className="mt-5 flex items-start gap-2 text-xs text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>{locationParts.join(' · ')}</span>
              </div>
            )}
          </div>

          {/* Direct contact action buttons: Bel, WhatsApp, Mail */}
          <div className="lg:col-span-7">
            <h2 className="text-base font-bold text-white">
              Direct contact opnemen
            </h2>
            <p className="mt-1.5 text-sm text-slate-400">
              {siteConfig.hours} — stuur een bericht via WhatsApp of bel direct.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534] whitespace-nowrap"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>WhatsApp ons</span>
              </a>

              <a
                href={siteConfig.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap"
              >
                <Phone className="h-4 w-4 shrink-0 text-slate-200" aria-hidden="true" />
                <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
              </a>

              <a
                href={`mailto:${siteConfig.email}?subject=Proefles%20aanvragen%20${encodeURIComponent(
                  siteConfig.businessName
                )}`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap"
              >
                <Mail className="h-4 w-4 shrink-0 text-slate-200" aria-hidden="true" />
                <span>Mail ons</span>
              </a>
            </div>

            <nav
              aria-label="Footernavigatie"
              className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-400"
            >
              <a href="#pakketten" className="transition-colors hover:text-white">
                Pakketten &amp; tarieven
              </a>
              <a href="#hoe-het-werkt" className="transition-colors hover:text-white">
                Hoe het werkt
              </a>
              <a href="#reviews" className="transition-colors hover:text-white">
                Google reviews
              </a>
              <a href="#faq" className="transition-colors hover:text-white">
                Veelgestelde vragen
              </a>
              <a href="#proefles" className="transition-colors hover:text-white">
                Proefles aanvragen
              </a>
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.businessName}. Alle rechten
            voorbehouden.
          </p>
          <p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="transition-colors hover:text-white"
            >
              {siteConfig.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
