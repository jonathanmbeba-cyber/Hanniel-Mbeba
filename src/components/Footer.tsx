import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { BRAND_IDENTITY } from '../data/hjmData';

type PolicyDocType = 'charter' | 'privacy' | null;

export function Footer() {
  const [activePolicy, setActivePolicy] = useState<PolicyDocType>(null);

  useEffect(() => {
    if (!activePolicy) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePolicy(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePolicy]);

  return (
    <footer className="bg-white py-12">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-slate-200">
          <div>
            <a
              href="#top"
              className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap"
            >
              HJM Logistics &amp; Investment
            </a>
            <p className="text-sm text-slate-600 mt-1.5">
              {BRAND_IDENTITY.motto} · Trucks, Passenger Buses &amp; Fleet Growth
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-sm text-slate-600"
          >
            <a href="#services" className="hover:text-slate-900 whitespace-nowrap">
              Services
            </a>
            <a href="#fleet-models" className="hover:text-slate-900 whitespace-nowrap">
              Fleet Models
            </a>
            <a href="#vision" className="hover:text-slate-900 whitespace-nowrap">
              Vision &amp; Logo
            </a>
            <a href="#roadmap" className="hover:text-slate-900 whitespace-nowrap">
              Launch Plan
            </a>
            <a href="#quote" className="hover:text-slate-900 whitespace-nowrap">
              Contact
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 HJM Logistics &amp; Investment. All rights reserved.</p>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActivePolicy('charter')}
              className="hover:text-slate-900 underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              Fleet &amp; Safety Charter
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy('privacy')}
              className="hover:text-slate-900 underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              Privacy &amp; Partner Notice
            </button>
          </div>
        </div>
      </div>

      {activePolicy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs"
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
              <h3 id="policy-dialog-title" className="text-lg font-bold text-slate-900">
                {activePolicy === 'charter'
                  ? 'HJM Fleet & Safety Charter'
                  : 'Privacy & Partner Inquiry Notice'}
              </h3>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close notice"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-5 text-sm text-slate-600 leading-relaxed space-y-3">
              {activePolicy === 'charter' ? (
                <>
                  <p>
                    HJM Logistics &amp; Investment is committed to disciplined vehicle upkeep,
                    licensed commercial drivers, GPS corridor monitoring, and comprehensive
                    cargo and passenger transit insurance across every operating truck and bus.
                  </p>
                  <p>
                    Preventive maintenance reserves are allocated from active trip revenue
                    before profit distribution to protect asset longevity and passenger safety.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Details shared through the HJM inquiry form are used solely to respond
                    to freight requests, bus charters, and fleet co-investment discussions.
                  </p>
                  <p>
                    We never sell or distribute partner contact details or commercial route
                    schedules to third parties.
                  </p>
                </>
              )}
            </div>

            <div className="pt-4 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
