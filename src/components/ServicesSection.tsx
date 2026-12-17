import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  SERVICE_DIVISIONS,
  type ServiceCategory,
  type ServiceDivision,
} from '../data/hjmData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

const FILTER_OPTIONS: { label: string; value: ServiceCategory }[] = [
  { label: 'All Divisions', value: 'All' },
  { label: 'Trucking', value: 'Trucking' },
  { label: 'Buses', value: 'Buses' },
  { label: 'Investment', value: 'Investment' },
];

export function ServicesSection({ onSelectServiceForQuote }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');

  const filteredServices =
    activeCategory === 'All'
      ? SERVICE_DIVISIONS
      : SERVICE_DIVISIONS.filter((item) => item.category === activeCategory);

  return (
    <section id="services" className="bg-slate-50 border-b border-slate-200 py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3"
              style={{ textWrap: 'balance' }}
            >
              Core Transport &amp; Investment Divisions
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Four focused divisions designed to move goods reliably, carry passengers safely,
              and grow commercial vehicle assets with disciplined oversight.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter HJM divisions"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeCategory === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(option.value)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {filteredServices.map((item) => (
            <ServiceCard
              key={item.id}
              item={item}
              isFullFilter={activeCategory === 'All'}
              onInquireClick={() => onSelectServiceForQuote(item.title)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface ServiceCardProps {
  item: ServiceDivision;
  isFullFilter: boolean;
  onInquireClick: () => void;
}

function ServiceCard({ item, isFullFilter, onInquireClick }: ServiceCardProps) {
  const isWide = isFullFilter && item.featured;

  return (
    <article
      className={`bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between ${
        isWide ? 'lg:col-span-2' : 'lg:col-span-1'
      }`}
    >
      <div className={`flex flex-col ${isWide ? 'md:grid md:grid-cols-12 h-full' : 'h-full'}`}>
        <div
          className={`p-6 sm:p-8 flex flex-col justify-between ${
            isWide && item.imageSrc ? 'md:col-span-7' : 'flex-1'
          }`}
        >
          <div>
            <div className="text-xs font-medium text-slate-500 mb-3 tabular-figures">
              <span>{item.category}</span>
              <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
              <span>{item.availability}</span>
            </div>

            <h3 className="text-xl font-semibold tracking-tight text-slate-900 mb-3">
              {item.number}. {item.title}
            </h3>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
              {item.summary}
            </p>
          </div>

          <div className="pt-5 border-t border-slate-100 space-y-3">
            <dl className="grid grid-cols-1 gap-2 text-xs">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <dt className="text-slate-500 font-medium">Capacity</dt>
                <dd className="font-mono text-slate-900 tabular-figures text-right">
                  {item.capacity}
                </dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <dt className="text-slate-500 font-medium">Coverage</dt>
                <dd className="text-slate-700 text-right">{item.coverage}</dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <dt className="text-slate-500 font-medium">Controls</dt>
                <dd className="text-slate-700 text-right">{item.standards}</dd>
              </div>
            </dl>

            <div className="pt-2">
              <button
                type="button"
                onClick={onInquireClick}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:text-amber-900 transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 rounded-sm py-1"
              >
                <span>Inquire About {item.title}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {isWide && item.imageSrc && (
          <div className="md:col-span-5 border-t md:border-t-0 md:border-l border-slate-200 bg-slate-100 min-h-[220px]">
            <ResilientImage
              src={item.imageSrc}
              alt={item.imageAlt || item.title}
              title={item.title}
              className="w-full h-full object-cover"
              containerClassName="w-full h-full min-h-[220px]"
            />
          </div>
        )}
      </div>
    </article>
  );
}
