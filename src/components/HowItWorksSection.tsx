import { siteConfig } from '../siteConfig';
import { ResilientImage } from './ResilientImage';

export function HowItWorksSection() {
  return (
    <section
      id="hoe-het-werkt"
      className="border-y border-slate-200/80 bg-slate-50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial left visual + intro */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div>
              <p className="text-sm font-semibold text-emerald-800">
                Hoe het werkt
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-slate-950 sm:text-4xl">
                In 3 simpele stappen op weg naar je rijbewijs
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Geen ingewikkelde inschrijfformulieren of onduidelijke afspraken.
                Bij {siteConfig.businessName} weet je vanaf de eerste les precies
                waar je aan toe bent.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
              <ResilientImage
                src={siteConfig.process.imageSrc}
                alt={siteConfig.process.imageAlt}
                fallbackTitle={`Persoonlijke rijles in ${siteConfig.region}`}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          {/* Right 3 clean numbered steps */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <ol className="divide-y divide-slate-200/90 border-y border-slate-200/90">
              {siteConfig.process.steps.map((step) => (
                <li
                  key={step.number}
                  className="grid grid-cols-1 gap-2 py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-2">
                    <span className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-emerald-800 tabular-nums sm:text-3xl">
                      {step.number}
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="text-xl font-bold text-slate-950">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-slate-600">
                      {step.description}
                    </p>
                    <p className="mt-2.5 text-xs font-semibold text-slate-500">
                      {step.durationNote}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
