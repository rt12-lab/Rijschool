import { Fragment } from 'react';
import { ArrowUpRight, Phone, Star } from 'lucide-react';
import { siteConfig } from '../siteConfig';
import { buildWhatsAppUrl } from '../utils/booking';
import { ResilientImage } from './ResilientImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Hero() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    siteConfig.defaultWhatsAppMessage
  );

  return (
    <section
      id="top"
      className="border-b border-slate-200/80 bg-white pt-6 pb-10 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial value proposition — engineered to fit cleanly above the fold on 375px–390px mobile */}
          <div className="flex flex-col justify-center lg:col-span-7">
            {/* Unboxed Google 4.9/5 review proof line (review count shown only when configured) */}
            <a
              href="#reviews"
              className="group mb-4 inline-flex w-fit flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-700 transition-colors hover:text-slate-950"
            >
              <span className="inline-flex items-center gap-0.5 text-amber-500" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-amber-500 text-amber-500" />
                ))}
              </span>
              <span className="font-semibold text-slate-950 tabular-nums">
                {siteConfig.googleRating}/5 op Google
              </span>
              {siteConfig.googleReviewCount !== null && (
                <>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-slate-600 underline decoration-slate-300 underline-offset-4 group-hover:decoration-slate-900">
                    {siteConfig.googleReviewCount} beoordelingen
                  </span>
                </>
              )}
            </a>

            <h1 className="text-[2rem] leading-[1.08] font-extrabold text-slate-950 sm:text-[2.75rem] lg:text-[3.35rem]">
              {siteConfig.hero.headline}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:mt-5 sm:text-lg">
              {siteConfig.hero.subtitle}
            </p>

            {/* Primary WhatsApp CTA + Secondary clickable tel: Call CTA */}
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#15803D] px-6 py-3.5 text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#166534] active:translate-y-0 whitespace-nowrap"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>{siteConfig.hero.primaryCtaLabel}</span>
              </a>

              <a
                href={siteConfig.phoneHref}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-base font-semibold text-slate-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 active:translate-y-0 whitespace-nowrap"
              >
                <Phone className="h-4 w-4 shrink-0 text-slate-700" aria-hidden="true" />
                <span className="tabular-nums">Bel {siteConfig.phoneDisplay}</span>
              </a>
            </div>

            {/* Clean unboxed local trust metadata line */}
            <div className="mt-5 flex flex-col gap-2 text-xs font-medium text-slate-600 sm:mt-6 sm:text-sm">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                {siteConfig.hero.highlights.map((item, idx) => (
                  <Fragment key={item}>
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                    )}
                    <span>{item}</span>
                  </Fragment>
                ))}
              </div>
              <a
                href="#proefles"
                className="inline-flex w-fit items-center gap-1 font-semibold text-emerald-800 hover:underline"
              >
                <span>Liever teruggebeld worden?</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right editorial Amsterdam photography card */}
          <div className="lg:col-span-5">
            <div className="relative h-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100">
              <ResilientImage
                src={siteConfig.hero.imageSrc}
                alt={siteConfig.hero.imageAlt}
                fallbackTitle={`${siteConfig.businessName} — ${siteConfig.region}`}
                className="aspect-[4/3] w-full object-cover lg:h-full lg:aspect-auto"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-5 pt-14 pr-20 text-white sm:pr-5">
                <p className="text-sm font-semibold tracking-tight">
                  {siteConfig.hero.imageCaptionTitle}
                </p>
                <p className="mt-0.5 text-xs text-slate-200">
                  {siteConfig.hero.imageCaptionSubtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
