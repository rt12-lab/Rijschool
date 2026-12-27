import { useState } from 'react';
import { ChevronDown, Star } from 'lucide-react';
import { siteConfig } from '../siteConfig';

export function ReviewsAndFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    siteConfig.faq[0]?.id ?? null
  );

  const toggleFaq = (id: string) => {
    setOpenFaqId((current) => (current === id ? null : id));
  };

  return (
    <div className="bg-white">
      {/* Reviews section */}
      <section
        id="reviews"
        className="border-b border-slate-200/80 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-emerald-800">
                Ervaringen uit de buurt
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-slate-950 sm:text-4xl">
                Beoordeeld met {siteConfig.googleRating} sterren op Google
              </h2>
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-700">
              <div className="flex items-center gap-0.5 text-amber-500" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <span className="font-bold text-slate-950 tabular-nums">
                {siteConfig.googleRating} / 5 op Google
              </span>
              {siteConfig.googleReviewCount !== null && (
                <>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="tabular-nums text-slate-600">
                    {siteConfig.googleReviewCount} Google-reviews
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {siteConfig.reviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/60 p-6 transition-colors duration-200 hover:border-slate-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="flex items-center gap-0.5 text-amber-500"
                      aria-label="5 van 5 sterren"
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-amber-500 text-amber-500"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-medium text-slate-500">
                      {review.dateLabel}
                    </span>
                  </div>

                  <p className="mt-3 text-xs font-semibold text-emerald-800">
                    {review.outcome}
                  </p>

                  <blockquote className="mt-3 text-sm leading-relaxed text-slate-700">
                    “{review.quote}”
                  </blockquote>
                </div>

                <footer className="mt-6 border-t border-slate-200/80 pt-4">
                  <p className="text-sm font-bold text-slate-950">
                    {review.author}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {review.neighborhood} · {review.transmissionLabel}
                  </p>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Short 3-question FAQ section */}
      <section id="faq" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-emerald-800">
                Veelgestelde vragen
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-slate-950 sm:text-4xl">
                Snel antwoord op de belangrijkste vragen
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Staat jouw vraag er niet bij? Stuur ons een kort appje en je krijgt
                snel een helder antwoord van je instructeur.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {siteConfig.faq.map((item) => {
                  const isOpen = openFaqId === item.id;
                  const panelId = `faq-panel-${item.id}`;
                  const buttonId = `faq-trigger-${item.id}`;

                  return (
                    <div key={item.id}>
                      <h3 className="m-0">
                        <button
                          id={buttonId}
                          type="button"
                          onClick={() => toggleFaq(item.id)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left text-base font-bold text-slate-950 transition-colors hover:text-emerald-800 sm:text-lg"
                        >
                          <span>{item.question}</span>
                          <ChevronDown
                            className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-emerald-800' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </h3>

                      {isOpen && (
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          className="pb-5 pr-8 text-base leading-relaxed text-slate-600"
                        >
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
