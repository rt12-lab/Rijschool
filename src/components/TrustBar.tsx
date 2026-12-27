import { siteConfig } from '../siteConfig';

export function TrustBar() {
  return (
    <section
      aria-label="Onze zekerheden"
      className="border-b border-slate-200/80 bg-slate-50"
    >
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-slate-200/80 md:grid-cols-3 md:divide-x md:divide-y-0">
          {siteConfig.trustBenefits.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-5 first:pt-0 last:pb-0 md:py-1 ${
                idx === 0
                  ? 'md:pr-8'
                  : idx === 1
                    ? 'md:px-8'
                    : 'md:pl-8'
              }`}
            >
              <p className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-slate-950 tabular-nums sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {metric.label}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
