import { Check, ArrowRight } from 'lucide-react';
import { siteConfig } from '../siteConfig';
import {
  buildPackageWhatsAppMessage,
  buildWhatsAppUrl,
  getPackagesForTransmission,
  type TransmissionType,
} from '../utils/booking';
import { WhatsAppIcon } from './WhatsAppIcon';

interface PackagesSectionProps {
  transmission: TransmissionType;
  onTransmissionChange: (next: TransmissionType) => void;
  selectedPackageId: string;
  onSelectPackageForForm: (packageId: string) => void;
}

export function PackagesSection({
  transmission,
  onTransmissionChange,
  selectedPackageId,
  onSelectPackageForForm,
}: PackagesSectionProps) {
  const packages = getPackagesForTransmission(transmission);

  return (
    <section id="pakketten" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header + functional Schakel / Automaat segmented control */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-emerald-800">
              Heldere lespakketten
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-950 sm:text-4xl">
              Transparante prijzen, zonder kleine lettertjes
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Alle lespakketten zijn inclusief 60 minuten volle lestijd, ophalen in
              overleg in {siteConfig.region} en jouw CBR-praktijkexamen.
            </p>
          </div>

          <div
            role="group"
            aria-label="Kies transmissie"
            className="inline-flex w-fit items-center rounded-xl border border-slate-200 bg-slate-100 p-1 shrink-0"
          >
            <button
              type="button"
              onClick={() => onTransmissionChange('schakel')}
              aria-pressed={transmission === 'schakel'}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                transmission === 'schakel'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Schakel
            </button>
            <button
              type="button"
              onClick={() => onTransmissionChange('automaat')}
              aria-pressed={transmission === 'automaat'}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                transmission === 'automaat'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Automaat
            </button>
          </div>
        </div>

        {/* 4 package cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg) => {
            const isHighlighted = Boolean(pkg.highlighted);
            const isSelected = selectedPackageId === pkg.id;
            const waUrl = buildWhatsAppUrl(
              siteConfig.whatsappNumber,
              buildPackageWhatsAppMessage(
                siteConfig.businessName,
                siteConfig.region,
                pkg.id,
                pkg.name,
                transmission,
                pkg.priceFormatted
              )
            );

            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-all duration-300 xl:p-6 ${
                  isHighlighted
                    ? 'border-slate-900 bg-slate-950 text-white'
                    : isSelected
                      ? 'border-emerald-700 bg-white text-slate-900'
                      : 'border-slate-200/90 bg-white text-slate-900 hover:border-slate-300'
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-semibold ${
                      isHighlighted ? 'text-emerald-400' : 'text-emerald-800'
                    }`}
                  >
                    {pkg.kicker}
                  </p>

                  <h3
                    className={`mt-2 text-xl font-bold ${
                      isHighlighted ? 'text-white' : 'text-slate-950'
                    }`}
                  >
                    {pkg.name}
                  </h3>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span
                      className={`font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight tabular-nums ${
                        isHighlighted ? 'text-white' : 'text-slate-950'
                      }`}
                    >
                      {pkg.priceFormatted}
                    </span>
                  </div>

                  <p
                    className={`mt-1 text-xs tabular-nums ${
                      isHighlighted ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {pkg.priceNote ?? pkg.perLessonLabel}
                  </p>

                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      isHighlighted ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {pkg.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-current/10 pt-5 text-sm">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isHighlighted ? 'text-emerald-400' : 'text-emerald-700'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={
                            isHighlighted ? 'text-slate-200' : 'text-slate-700'
                          }
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-col gap-2.5">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] px-3.5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#166534] whitespace-nowrap"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>{pkg.ctaLabel}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectPackageForForm(pkg.id)}
                    className={`inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      isHighlighted
                        ? 'border-white/20 text-slate-200 hover:bg-white/10 hover:text-white'
                        : 'border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950'
                    }`}
                  >
                    <span>
                      {isSelected ? 'Gekozen in formulier' : 'Via terugbelverzoek'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
