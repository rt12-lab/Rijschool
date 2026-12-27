/**
 * ============================================================================
 * CENTRALE WEBSITE-CONFIGURATIE
 * ============================================================================
 * Pas alleen dit bestand aan om de hele website binnen 5 minuten klaar te maken
 * voor een andere rijschool (bijv. Rijschool Maximaal of Rijschooldamsko).
 * Alle teksten, links (tel: en wa.me), pakketten, voordelen, reviews en FAQ
 * worden automatisch vanuit dit bestand ingeladen.
 * ============================================================================
 */

export interface TrustBenefit {
  value: string;
  label: string;
  detail: string;
}

export interface PackageDefinition {
  id: string;
  name: string;
  kicker: string;
  lessons: number;
  lessonMinutes: number;
  basePriceSchakel: number;
  basePriceAutomaat: number;
  priceNote?: string;
  description: string;
  includes: string[];
  highlighted?: boolean;
  ctaLabel: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  durationNote: string;
}

export interface StudentReview {
  id: string;
  author: string;
  neighborhood: string;
  dateLabel: string;
  transmissionLabel: string;
  outcome: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteConfig {
  /** Bedrijfsgegevens */
  businessName: string;
  /** 2-letter monogram links van de bedrijfsnaam */
  monogram: string;
  /** Hoofdregio (bijv. Amsterdam-Zuidoost) */
  region: string;
  /** Werkgebied voor ophaalservice en voettekst */
  serviceAreas: string;
  /** Weergave telefoonnummer */
  phoneDisplay: string;
  /** Klikbare tel:-link */
  phoneHref: string;
  /** WhatsApp-nummer in internationaal formaat (zonder + of spaties) */
  whatsappNumber: string;
  /** E-mailadres voor contactknop & footer */
  email: string;
  /** Openingstijden */
  hours: string;
  /** Optionele adres-, CBR- en KvK-gegevens (laat leeg om te verbergen) */
  address?: string;
  cbrCode?: string;
  kvkNumber?: string;
  /** Copyright-jaar in de footer */
  copyrightYear: number;

  /** Google-beoordeling */
  googleRating: string;
  /**
   * Vul hier het echte aantal Google-reviews in (bijv. 120),
   * of laat op `null` om het aantal tijdelijk te verbergen.
   */
  googleReviewCount: number | null;

  /** Standaard WhatsApp-bericht voor header, hero, footer en zwevende knop */
  defaultWhatsAppMessage: string;

  /** Hero-teksten en foto */
  hero: {
    headline: string;
    subtitle: string;
    primaryCtaLabel: string;
    highlights: string[];
    imageSrc: string;
    imageAlt: string;
    imageCaptionTitle: string;
    imageCaptionSubtitle: string;
  };

  /** Vertrouwensbalk (3 concrete voordelen) */
  trustBenefits: TrustBenefit[];

  /** Pakketten & tarieven */
  packages: PackageDefinition[];

  /** Hoe het werkt (3 stappen + foto) */
  process: {
    imageSrc: string;
    imageAlt: string;
    steps: ProcessStep[];
  };

  /** Klantbeoordelingen */
  reviews: StudentReview[];

  /** Veelgestelde vragen (3 vragen) */
  faq: FaqItem[];
}

export const siteConfig: SiteConfig = {
  businessName: 'Rijschool Ribbaz',
  monogram: 'RR',
  region: 'Amsterdam-Zuidoost',
  serviceAreas: 'Amsterdam-Zuidoost, Diemen & Duivendrecht',
  phoneDisplay: '06 45757566',
  phoneHref: 'tel:+31645757566',
  whatsappNumber: '31645757566',
  email: 'info@rijschoolribbaz.nl',
  hours: 'Ma t/m za · 08:00 – 21:00',
  address: 'Amsterdam-Zuidoost',
  cbrCode: undefined,
  kvkNumber: undefined,
  copyrightYear: 2027,

  googleRating: '4.9',
  googleReviewCount: null,

  defaultWhatsAppMessage:
    'Hoi Rijschool Ribbaz, ik wil graag een proefles in Amsterdam-Zuidoost aanvragen. Wanneer is er plek?',

  hero: {
    headline: 'Vlot en zelfverzekerd je rijbewijs halen in Amsterdam-Zuidoost',
    subtitle:
      'Snel starten met een vaste, rustige instructeur. Je rijdt in moderne lesauto’s (schakel of automaat) met ophalen in overleg in Zuidoost, Diemen of bij Bijlmer ArenA.',
    primaryCtaLabel: 'Proefles aanvragen via WhatsApp',
    highlights: ['Snel starten', 'Schakel & automaat', 'Avond & zaterdag'],
    imageSrc: '/src/assets/images/hero_driving_amsterdam_1798364188759.jpg',
    imageAlt: 'Moderne lesauto van Rijschool Ribbaz op een zonnige laan in Amsterdam',
    imageCaptionTitle: 'Moderne lesauto’s',
    imageCaptionSubtitle: 'Lessen in Amsterdam-Zuidoost, Diemen & Duivendrecht',
  },

  trustBenefits: [
    {
      value: 'Direct contact',
      label: 'Snel reactie via WhatsApp',
      detail: 'Direct schakelen met je instructeur om je proefles of lestijden af te stemmen.',
    },
    {
      value: 'Snel starten',
      label: 'Flexibel lessen in de regio',
      detail: 'Overdag, ’s avonds of op zaterdag rijden in Amsterdam-Zuidoost, Diemen en Duivendrecht.',
    },
    {
      value: 'Transparant',
      label: 'Heldere pakketten en prijzen',
      detail: 'Duidelijke afspraken vooraf zonder verrassingen, inclusief persoonlijk lesadvies.',
    },
  ],

  packages: [
    {
      id: 'proefles',
      name: 'Kennismaking & Proefles',
      kicker: 'Vrijblijvend kennismaken',
      lessons: 1,
      lessonMinutes: 60,
      basePriceSchakel: 45,
      basePriceAutomaat: 45,
      priceNote: '60 min proefrijden & persoonlijk advies',
      description:
        'Rijd direct 60 minuten door Amsterdam-Zuidoost en ontvang daarna een eerlijk, persoonlijk lesadvies.',
      includes: [
        '60 minuten rijden in een moderne lesauto',
        'Ophalen thuis of bij station Bijlmer ArenA in overleg',
        'Direct duidelijkheid over welk pakket bij jou past',
      ],
      ctaLabel: 'Proefles aanvragen',
    },
    {
      id: 'basis',
      name: 'Basis Pakket',
      kicker: 'Voor snelle leerlingen',
      lessons: 25,
      lessonMinutes: 60,
      basePriceSchakel: 1625,
      basePriceAutomaat: 1695,
      description:
        'Ideaal als je al enige rijervaring hebt of vlot leert en gericht richting het CBR-examen wilt werken.',
      includes: [
        '25 rijlessen van 60 minuten',
        'Inclusief CBR-praktijkexamen',
        'Vaste instructeur & persoonlijk lesplan',
        'Betalen in termijnen bespreekbaar',
      ],
      ctaLabel: 'Kies Basis Pakket',
    },
    {
      id: 'compleet',
      name: 'Compleet Pakket',
      kicker: 'Meest gekozen in Zuidoost',
      lessons: 35,
      lessonMinutes: 60,
      basePriceSchakel: 2295,
      basePriceAutomaat: 2395,
      description:
        'Ons meest complete totaalpakket voor beginners. Inclusief Tussentijdse Toets om alvast te wennen aan het examen.',
      includes: [
        '35 rijlessen van 60 minuten',
        'Inclusief CBR-praktijkexamen én Tussentijdse Toets',
        'Vaste instructeur & persoonlijk lesplan',
        'Betalen in termijnen bespreekbaar',
      ],
      highlighted: true,
      ctaLabel: 'Kies Compleet',
    },
    {
      id: 'spoed',
      name: 'Spoedcursus 2–4 weken',
      kicker: 'Snel je rijbewijs nodig',
      lessons: 30,
      lessonMinutes: 60,
      basePriceSchakel: 2145,
      basePriceAutomaat: 2235,
      description:
        'Intensief lesprogramma op maat met meerdere blokuren per week, zodat je vlot richting je praktijkexamen werkt.',
      includes: [
        '30 rijlessen in geplande blokuren van 120 minuten',
        'Inclusief CBR-praktijkexamen in de planning',
        'Persoonlijke intake-rijles om het tempo te bepalen',
        'Snel starten op beschikbare dagen',
      ],
      ctaLabel: 'Plan spoedcursus',
    },
  ],

  process: {
    imageSrc: '/src/assets/images/lesson_cockpit_amsterdam_1798364188843.jpg',
    imageAlt: 'Rijles vanuit de lesauto met rustige persoonlijke begeleiding in Amsterdam',
    steps: [
      {
        number: '01.',
        title: 'App of bel om je proefles aan te vragen',
        description:
          'Stuur een kort WhatsApp-bericht of bel direct. We stemmen snel een moment af dat jou uitkomt — ook ’s avonds of op zaterdag.',
        durationNote: 'Snel starten in Amsterdam-Zuidoost',
      },
      {
        number: '02.',
        title: 'Rijden met jouw vaste instructeur',
        description:
          'We spreken samen af waar we je ophalen: thuis, op school of bij station Bijlmer ArenA. Je rijdt in een moderne lesauto en bouwt stap voor stap vertrouwen op.',
        durationNote: 'Schakel of automaat · 60 min per les',
      },
      {
        number: '03.',
        title: 'Zelfverzekerd naar je CBR-examen',
        description:
          'In de laatste lessen oefenen we de belangrijke examenroutes rondom Amsterdam-Zuidoost, Diemen en de snelwegen A2 en A9, zodat je ontspannen afrijdt.',
        durationNote: 'Goed voorbereid het praktijkexamen in',
      },
    ],
  },

  reviews: [
    {
      id: 'rev-1',
      author: 'Sanne Vermeer',
      neighborhood: 'Amsterdam-Zuidoost (Venserpolder)',
      dateLabel: 'Recente ervaring',
      transmissionLabel: 'Automaat · Compleet Pakket',
      outcome: 'In 1 keer geslaagd',
      quote:
        'Ik vond het in het begin best spannend, maar mijn instructeur bleef elke les rustig en legde alles helder uit. We oefenden precies de drukke kruispunten rondom de Gooiseweg en Diemen, waardoor het examen vertrouwd voelde.',
    },
    {
      id: 'rev-2',
      author: 'Youssef El Amrani',
      neighborhood: 'Diemen-Zuid',
      dateLabel: 'Recente ervaring',
      transmissionLabel: 'Schakel · Spoedcursus',
      outcome: 'Vlot geslaagd',
      quote:
        'Snel kunnen starten en prettige communicatie via WhatsApp. Duidelijke afspraken over de lessen en altijd stipt op tijd opgehaald bij station Bijlmer ArenA.',
    },
    {
      id: 'rev-3',
      author: 'Daan van der Berg',
      neighborhood: 'Amsterdam-Zuidoost (Gaasperdam)',
      dateLabel: 'Recente ervaring',
      transmissionLabel: 'Schakel · Basis Pakket',
      outcome: 'In 1 keer geslaagd',
      quote:
        'Fijne rijschool zonder verkooppraatjes. Na de proefles kreeg ik direct een eerlijk advies over het aantal lessen. De rustige uitleg en directe feedback maakten echt het verschil.',
    },
  ],

  faq: [
    {
      id: 'faq-start',
      question: 'Hoe snel kan ik beginnen met rijlessen in Amsterdam-Zuidoost?',
      answer:
        'Je kunt op korte termijn starten. Na je WhatsApp-bericht of telefoontje plannen we direct een proefles in op een moment dat jou uitkomt — ook in de avonduren of op zaterdag.',
    },
    {
      id: 'faq-payment',
      question: 'Kan ik mijn lespakket in termijnen betalen?',
      answer:
        'Ja, betalen in termijnen is bespreekbaar. Tijdens of na de proefles kijken we samen welk pakket en welke betaalregeling het beste bij jouw situatie past.',
    },
    {
      id: 'faq-pickup',
      question: 'Waar word ik opgehaald en afgezet voor mijn rijles?',
      answer:
        'We halen je in overleg op in Amsterdam-Zuidoost, Diemen en Duivendrecht. Dat kan thuis zijn, maar ook bij station Bijlmer ArenA, je werk of je school.',
    },
  ],
};
