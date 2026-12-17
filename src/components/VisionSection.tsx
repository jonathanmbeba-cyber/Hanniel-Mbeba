import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { BRAND_IDENTITY } from '../data/hjmData';
import { BrandMark, HJM_LOGO_SVG_STRING } from './BrandMark';

export function VisionSection() {
  const [copied, setCopied] = useState(false);

  const handleDownloadLogo = () => {
    const blob = new Blob([HJM_LOGO_SVG_STRING], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'hjm-logistics-investment-logo.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyBrandText = async () => {
    const text = [
      `${BRAND_IDENTITY.companyName}`,
      `Motto: ${BRAND_IDENTITY.motto}`,
      `Vision: ${BRAND_IDENTITY.vision}`,
      `Mission: ${BRAND_IDENTITY.mission}`,
    ].join('\n\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="vision" className="bg-slate-50 border-b border-slate-200 py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <h2
            className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3"
            style={{ textWrap: 'balance' }}
          >
            Brand Identity, Motto &amp; Vision
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Built to give HJM Logistics &amp; Investment a clear identity across truck livery,
            bus branding, investor proposals, and official documents.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Logo Mark & Downloadable Asset */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs font-medium text-slate-500 mb-6">
                Official Emblem
                <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
                Vector SVG
              </div>

              <div className="py-6 flex flex-col items-center justify-center rounded-lg bg-slate-50 border border-slate-200 mb-6">
                <BrandMark className="w-24 h-24 mb-4" />
                <div className="text-base font-bold tracking-tight text-slate-900">
                  HJM
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  Logistics &amp; Investment
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                A geometric H-monogram paired with a rising transport lane bar in deep slate
                and amber—ready for truck doors, coach panels, and letterheads.
              </p>
            </div>

            <button
              type="button"
              onClick={handleDownloadLogo}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Logo (SVG)</span>
            </button>
          </div>

          {/* Motto, Vision & Mission */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100">
                <div>
                  <div className="text-xs font-medium text-slate-500 mb-1">
                    Company Motto
                  </div>
                  <p className="text-xl sm:text-2xl font-bold tracking-tight text-amber-800">
                    &ldquo;{BRAND_IDENTITY.motto}&rdquo;
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyBrandText}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 hover:text-slate-900 border border-slate-300 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      <span>Copied Brand Copy</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Motto &amp; Vision</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-2">
                    Vision Statement
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {BRAND_IDENTITY.vision}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-2">
                    Mission Statement
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {BRAND_IDENTITY.mission}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {BRAND_IDENTITY.pillars.map((pillar) => (
                <div key={pillar.title}>
                  <h4 className="text-sm font-semibold text-slate-900 mb-1">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
