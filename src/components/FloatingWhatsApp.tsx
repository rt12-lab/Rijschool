import { siteConfig } from '../siteConfig';
import { buildWhatsAppUrl } from '../utils/booking';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    siteConfig.defaultWhatsAppMessage
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Direct appen via WhatsApp met ${siteConfig.businessName}`}
      className="fixed right-4 bottom-4 z-40 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-[#15803D] text-sm font-semibold text-white shadow-lg shadow-slate-950/20 ring-1 ring-white/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#166534] active:translate-y-0 sm:right-6 sm:bottom-6 sm:h-13 sm:w-auto sm:px-5 whitespace-nowrap"
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline">Direct appen</span>
    </a>
  );
}
