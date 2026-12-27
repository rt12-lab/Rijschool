import { siteConfig, type PackageDefinition } from '../siteConfig';

export type TransmissionType = 'schakel' | 'automaat';

export type PreferredTimeOfDay = 'ochtend' | 'middag' | 'avond' | 'flexibel';

export interface ComputedPackage extends PackageDefinition {
  price: number;
  priceFormatted: string;
  perLessonLabel: string;
  transmission: TransmissionType;
}

export interface ProeflesFormInput {
  name: string;
  phone: string;
  transmission: TransmissionType;
  packageId: string;
  preferredTime: PreferredTimeOfDay;
}

export interface ProeflesFormErrors {
  name?: string;
  phone?: string;
}

export interface ProeflesValidationResult {
  valid: boolean;
  errors: ProeflesFormErrors;
}

export function formatEuro(amount: number): string {
  if (amount === 0) {
    return 'Op aanvraag';
  }
  const formatted = amount.toLocaleString('nl-NL');
  return `€ ${formatted}`;
}

export function normalizeWhatsAppNumber(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.startsWith('00')) {
    return digits.slice(2);
  }
  if (digits.startsWith('06') && digits.length === 10) {
    return `31${digits.slice(1)}`;
  }
  if (digits.startsWith('0') && digits.length === 10) {
    return `31${digits.slice(1)}`;
  }
  return digits;
}

export function buildWhatsAppUrl(rawPhone: string, message: string): string {
  const phone = normalizeWhatsAppNumber(rawPhone);
  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${phone}?text=${encodedMessage}`;
}

export function getPackagesForTransmission(
  transmission: TransmissionType
): ComputedPackage[] {
  return siteConfig.packages.map((pkg) => {
    const price =
      transmission === 'automaat' ? pkg.basePriceAutomaat : pkg.basePriceSchakel;
    const priceFormatted = formatEuro(price);

    let perLessonLabel: string;
    if (pkg.id === 'proefles') {
      perLessonLabel = `${pkg.lessonMinutes} min proefrijden`;
    } else {
      const approxPerLesson = Math.round(price / pkg.lessons);
      perLessonLabel = `${pkg.lessons} lessen · incl. CBR-examen (ca. € ${approxPerLesson}/les)`;
    }

    return {
      ...pkg,
      price,
      priceFormatted,
      perLessonLabel,
      transmission,
    };
  });
}

export function buildPackageWhatsAppMessage(
  businessName: string,
  region: string,
  packageId: string,
  packageName: string,
  transmission: TransmissionType,
  priceFormatted: string
): string {
  const modeLabel = transmission === 'automaat' ? 'automaat' : 'schakel';
  if (packageId === 'proefles') {
    return `Hoi ${businessName}, ik wil graag een proefles (${modeLabel}) in ${region} aanvragen. Wanneer is er plek?`;
  }
  return `Hoi ${businessName}, ik heb interesse in het ${packageName} (${modeLabel}, ${priceFormatted}). Kunnen we eerst een proefles inplannen?`;
}

export function isValidDutchPhone(rawPhone: string): boolean {
  const trimmed = rawPhone.trim();
  if (!trimmed) return false;
  const cleaned = trimmed.replace(/[\s\-()]/g, '');
  return /^(?:(?:\+31|0031)[1-9]\d{8}|0[1-9]\d{8})$/.test(cleaned);
}

export function validateProeflesForm(
  input: ProeflesFormInput
): ProeflesValidationResult {
  const errors: ProeflesFormErrors = {};

  const trimmedName = input.name.trim();
  if (trimmedName.length < 2) {
    errors.name = 'Vul je voor- en achternaam in (minimaal 2 tekens).';
  }

  if (!isValidDutchPhone(input.phone)) {
    errors.phone =
      'Vul een geldig Nederlands 06- of telefoonnummer in (bijv. 06 45757566).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildFormWhatsAppMessage(
  businessName: string,
  input: ProeflesFormInput,
  packageName: string
): string {
  const modeLabel = input.transmission === 'automaat' ? 'Automaat' : 'Schakel';
  const timeLabels: Record<PreferredTimeOfDay, string> = {
    ochtend: 'in de ochtend',
    middag: 'in de middag',
    avond: 'in de avond',
    flexibel: 'flexibel overdag of ’s avonds',
  };

  return `Hoi ${businessName}, mijn naam is ${input.name.trim()}. Ik wil graag een proefles aanvragen (${modeLabel} · ${packageName}). Mijn voorkeur is ${timeLabels[input.preferredTime]} en ik ben bereikbaar op ${input.phone.trim()}.`;
}
