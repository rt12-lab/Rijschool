import { useState, type FormEvent } from 'react';
import { CheckCircle2, Phone } from 'lucide-react';
import { siteConfig } from '../siteConfig';
import {
  buildFormWhatsAppMessage,
  buildWhatsAppUrl,
  getPackagesForTransmission,
  validateProeflesForm,
  type PreferredTimeOfDay,
  type ProeflesFormErrors,
  type TransmissionType,
} from '../utils/booking';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProeflesFormSectionProps {
  transmission: TransmissionType;
  onTransmissionChange: (next: TransmissionType) => void;
  selectedPackageId: string;
  onPackageChange: (id: string) => void;
}

const TIME_OPTIONS: Array<{ value: PreferredTimeOfDay; label: string }> = [
  { value: 'flexibel', label: 'Flexibel' },
  { value: 'ochtend', label: 'Ochtend' },
  { value: 'middag', label: 'Middag' },
  { value: 'avond', label: 'Avond / Za' },
];

export function ProeflesFormSection({
  transmission,
  onTransmissionChange,
  selectedPackageId,
  onPackageChange,
}: ProeflesFormSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredTime, setPreferredTime] = useState<PreferredTimeOfDay>('flexibel');
  const [errors, setErrors] = useState<ProeflesFormErrors>({});
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    phone: string;
    packageName: string;
    transmission: TransmissionType;
    preferredTime: PreferredTimeOfDay;
    whatsappUrl: string;
  } | null>(null);

  const packages = getPackagesForTransmission(transmission);
  const currentPackage =
    packages.find((pkg) => pkg.id === selectedPackageId) ?? packages[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const input = {
      name,
      phone,
      transmission,
      packageId: currentPackage.id,
      preferredTime,
    };

    const validation = validateProeflesForm(input);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const message = buildFormWhatsAppMessage(
      siteConfig.businessName,
      input,
      currentPackage.name
    );

    setSubmittedData({
      name: input.name.trim(),
      phone: input.phone.trim(),
      packageName: currentPackage.name,
      transmission: input.transmission,
      preferredTime: input.preferredTime,
      whatsappUrl: buildWhatsAppUrl(siteConfig.whatsappNumber, message),
    });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setName('');
    setPhone('');
    setErrors({});
  };

  return (
    <section
      id="proefles"
      className="border-t border-slate-200/80 bg-slate-50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
          {/* Left conversion copy */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-semibold text-emerald-800">
                Vrijblijvend kennismaken
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-slate-950">
                Proefles aanvragen
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Laat je naam en 06-nummer achter. We bellen of appen je snel terug
                om een geschikt moment in {siteConfig.region} af te spreken.
              </p>
            </div>

            <div className="mt-8 border-t border-slate-200/80 pt-6">
              <p className="text-xs font-semibold text-slate-500">
                Liever direct iemand spreken?
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100 whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-slate-700" aria-hidden="true" />
                  <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
                </a>
                <span className="text-xs text-slate-500">{siteConfig.hours}</span>
              </div>
            </div>
          </div>

          {/* Right validated booking form or live confirmation state */}
          <div className="lg:col-span-7">
            {submittedData ? (
              <div
                role="status"
                aria-live="polite"
                className="flex h-full flex-col justify-between rounded-xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center gap-2.5 text-emerald-800">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <h3 className="text-xl font-bold text-slate-950">
                      Aanvraag ontvangen, {submittedData.name}
                    </h3>
                  </div>

                  <p className="mt-3 text-base leading-relaxed text-slate-700">
                    We nemen op <strong className="tabular-nums">{submittedData.phone}</strong>{' '}
                    zo snel mogelijk contact met je op voor{' '}
                    <strong>{submittedData.packageName}</strong> (
                    {submittedData.transmission === 'automaat' ? 'Automaat' : 'Schakel'}).
                  </p>

                  <p className="mt-3 text-sm text-slate-600">
                    Wil je direct je voorkeurstijd vastleggen? Verstuur je aanvraag
                    met één klik via WhatsApp.
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={submittedData.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#15803D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534] whitespace-nowrap"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Verstuur direct via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
                  >
                    Gegevens aanpassen
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="proefles-naam"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Voor- en achternaam
                    </label>
                    <input
                      id="proefles-naam"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Bijv. Lisa de Vries"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'proefles-naam-error' : undefined}
                      className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 transition-colors ${
                        errors.name
                          ? 'border-red-500'
                          : 'border-slate-300 hover:border-slate-400'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="proefles-naam-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="proefles-telefoon"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Telefoon- of WhatsApp-nummer
                    </label>
                    <input
                      id="proefles-telefoon"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="06-12345678"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) {
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={
                        errors.phone ? 'proefles-telefoon-error' : undefined
                      }
                      className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 tabular-nums transition-colors ${
                        errors.phone
                          ? 'border-red-500'
                          : 'border-slate-300 hover:border-slate-400'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="proefles-telefoon-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="proefles-pakket"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Gewenst pakket
                    </label>
                    <select
                      id="proefles-pakket"
                      name="packageId"
                      value={currentPackage.id}
                      onChange={(e) => onPackageChange(e.target.value)}
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 transition-colors hover:border-slate-400"
                    >
                      {packages.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name} ({pkg.priceFormatted})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-sm font-semibold text-slate-900">
                      Schakel of automaat
                    </span>
                    <div
                      role="group"
                      aria-label="Kies schakel of automaat in formulier"
                      className="mt-1.5 grid grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1"
                    >
                      <button
                        type="button"
                        onClick={() => onTransmissionChange('schakel')}
                        aria-pressed={transmission === 'schakel'}
                        className={`min-h-[38px] rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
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
                        className={`min-h-[38px] rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
                          transmission === 'automaat'
                            ? 'bg-white text-slate-950 shadow-xs'
                            : 'text-slate-600 hover:text-slate-950'
                        }`}
                      >
                        Automaat
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-semibold text-slate-900">
                    Voorkeur moment voor proefles
                  </span>
                  <div
                    role="group"
                    aria-label="Voorkeur moment"
                    className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-4"
                  >
                    {TIME_OPTIONS.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setPreferredTime(option.value)}
                        aria-pressed={preferredTime === option.value}
                        className={`min-h-[42px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                          preferredTime === option.value
                            ? 'border-slate-900 bg-slate-900 text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[50px] w-full items-center justify-center rounded-xl bg-[#15803D] px-6 py-3 text-base font-semibold text-white transition-all duration-200 hover:bg-[#166534] active:scale-[0.99] sm:w-auto whitespace-nowrap"
                  >
                    Proefles aanvragen
                  </button>
                  <p className="mt-2.5 text-xs text-slate-500">
                    Geen verplichtingen. Je zit nergens aan vast na de proefles.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
