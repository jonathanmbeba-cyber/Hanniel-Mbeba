import { ArrowRight } from 'lucide-react';
import { BRAND_IDENTITY, HERO_METRICS } from '../data/hjmData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onRequestQuote: () => void;
}

export function Hero({ onRequestQuote }: HeroProps) {
  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-6 py-12 lg:py-20">
        {/* 2-Column Hero Split with matched stretch height */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-slate-600 mb-4">
              Freight Haulage
              <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
              Passenger Coaches
              <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
              Fleet Investment
            </p>

            <h1
              className="font-bold tracking-tight text-slate-900 leading-[1.08] mb-5"
              style={{
                fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                textWrap: 'balance',
              }}
            >
              Trucking, passenger coaches, and structured fleet investment.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[54ch] mb-4">
              HJM Logistics &amp; Investment moves commercial cargo with heavy-duty trucks,
              connects travelers with dependable intercity buses, and builds transparent,
              asset-backed vehicle partnerships.
            </p>

            <p className="text-sm font-semibold text-amber-800 mb-8">
              Motto: &ldquo;{BRAND_IDENTITY.motto}&rdquo;
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-amber-700 hover:bg-amber-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2"
              >
                <span>Book Transport or Invest</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#vision"
                className="text-sm font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
              >
                View Vision &amp; Logo
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[440px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src="/src/assets/images/hjm_hero_fleet_1797505637401.jpg"
                alt="Commercial freight trucks and intercity passenger coach bus parked at a modern transport depot"
                title="HJM Commercial Trucks & Coaches"
                className="w-full h-full lg:h-full object-cover"
                containerClassName="w-full h-full min-h-[360px]"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Operational Overview Strip */}
        <div className="mt-12 lg:mt-16 pt-10 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <div className="font-mono text-2xl sm:text-3xl font-medium tracking-tight text-slate-900 tabular-figures">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-slate-900">{metric.label}</div>
              <p className="text-sm text-slate-600 leading-snug">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
