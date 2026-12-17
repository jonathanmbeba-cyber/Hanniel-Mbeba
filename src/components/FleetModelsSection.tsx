import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { FLEET_PROGRAMS, type FleetProgram } from '../data/hjmData';
import { ResilientImage } from './ResilientImage';

interface FleetModelsSectionProps {
  onRequestProgramQuote: (programTitle: string) => void;
}

export function FleetModelsSection({ onRequestProgramQuote }: FleetModelsSectionProps) {
  const [selectedProgram, setSelectedProgram] = useState<FleetProgram | null>(null);

  useEffect(() => {
    if (!selectedProgram) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProgram(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProgram]);

  const leadProgram = FLEET_PROGRAMS[0];
  const secondaryPrograms = FLEET_PROGRAMS.slice(1);

  return (
    <section id="fleet-models" className="bg-white border-b border-slate-200 py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <h2
            className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3"
            style={{ textWrap: 'balance' }}
          >
            Fleet Operations &amp; Investment Models
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            How HJM pairs disciplined daily trucking and bus operations with asset-backed
            fleet partnerships so vehicles stay roadworthy and commercially productive.
          </p>
        </div>

        {/* Lead Program Split */}
        <article className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/60 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 bg-slate-100 min-h-[260px]">
              <ResilientImage
                src={leadProgram.imageSrc}
                alt={leadProgram.imageAlt || leadProgram.title}
                title={leadProgram.title}
                className="w-full h-full lg:h-full object-cover"
                containerClassName="w-full h-full min-h-[260px]"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between bg-white">
              <div>
                <div className="text-xs font-medium text-slate-500 mb-3 tabular-figures">
                  <span>{leadProgram.division}</span>
                  <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
                  <span>{leadProgram.assetClass}</span>
                  <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
                  <span>{leadProgram.stage}</span>
                </div>

                <div className="font-mono text-2xl sm:text-3xl font-semibold text-amber-700 tracking-tight mb-1 tabular-figures">
                  {leadProgram.headlineMetric}
                </div>
                <p className="text-xs text-slate-500 mb-4">{leadProgram.metricContext}</p>

                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 mb-3">
                  {leadProgram.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                  {leadProgram.summary}
                </p>

                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 mb-6">
                  <div className="text-xs font-semibold text-slate-800 mb-1">
                    Partner Alignment
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {leadProgram.investorValue}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
                <div className="text-xs text-slate-600 font-mono tabular-figures">
                  {leadProgram.specs.vehicleType}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProgram(leadProgram)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                >
                  <span>Inspect Model Brief</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Secondary Fleet Models */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondaryPrograms.map((program) => (
            <article
              key={program.id}
              className="border border-slate-200 rounded-xl bg-white p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-medium text-slate-500 mb-3 tabular-figures">
                  <span>{program.division}</span>
                  <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
                  <span>{program.assetClass}</span>
                  <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
                  <span>{program.stage}</span>
                </div>

                <div className="font-mono text-2xl font-semibold text-amber-700 tracking-tight mb-1 tabular-figures">
                  {program.headlineMetric}
                </div>
                <p className="text-xs text-slate-500 mb-4">{program.metricContext}</p>

                <h3 className="text-xl font-semibold tracking-tight text-slate-900 mb-3">
                  {program.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {program.summary}
                </p>

                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 mb-6">
                  <div className="text-xs font-semibold text-slate-800 mb-1">
                    Operational Edge
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {program.operationsFocus}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
                <span className="text-xs font-mono text-slate-600 tabular-figures">
                  {program.specs.payloadOrSeats}
                </span>

                <button
                  type="button"
                  onClick={() => setSelectedProgram(program)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                >
                  <span>Inspect Model Brief</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Program Brief Modal */}
      {selectedProgram && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="program-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs"
          onClick={() => setSelectedProgram(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <div className="text-xs font-medium text-slate-500 mb-1.5 tabular-figures">
                  <span>{selectedProgram.division}</span>
                  <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
                  <span>{selectedProgram.assetClass}</span>
                </div>
                <h3
                  id="program-modal-title"
                  className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900"
                >
                  {selectedProgram.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
                aria-label="Close model brief"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-6 space-y-6">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                <div className="font-mono text-2xl font-semibold text-amber-700 tabular-figures">
                  {selectedProgram.headlineMetric}
                </div>
                <p className="text-xs text-slate-600 mt-1">{selectedProgram.metricContext}</p>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-3.5 rounded-lg border border-slate-200">
                  <dt className="text-xs text-slate-500 mb-1">Vehicle Specification</dt>
                  <dd className="font-medium text-slate-900">
                    {selectedProgram.specs.vehicleType}
                  </dd>
                </div>
                <div className="p-3.5 rounded-lg border border-slate-200">
                  <dt className="text-xs text-slate-500 mb-1">Capacity / Seating</dt>
                  <dd className="font-mono font-medium text-slate-900 tabular-figures">
                    {selectedProgram.specs.payloadOrSeats}
                  </dd>
                </div>
                <div className="p-3.5 rounded-lg border border-slate-200">
                  <dt className="text-xs text-slate-500 mb-1">Operating Structure</dt>
                  <dd className="font-medium text-slate-900">
                    {selectedProgram.specs.operatingModel}
                  </dd>
                </div>
                <div className="p-3.5 rounded-lg border border-slate-200">
                  <dt className="text-xs text-slate-500 mb-1">Safety &amp; Compliance</dt>
                  <dd className="font-medium text-slate-900">
                    {selectedProgram.specs.safetyCompliance}
                  </dd>
                </div>
              </dl>

              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-1.5">
                    Operational Discipline
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {selectedProgram.operationsFocus}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-1.5">
                    Commercial &amp; Investment Value
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {selectedProgram.investorValue}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
                className="px-4 py-2 text-xs font-medium text-slate-700 hover:text-slate-900 border border-slate-300 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                Close Brief
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = selectedProgram.title;
                  setSelectedProgram(null);
                  onRequestProgramQuote(title);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-amber-700 hover:bg-amber-800 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Inquire About This Model</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
