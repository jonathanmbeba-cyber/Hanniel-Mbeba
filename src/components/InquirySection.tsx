import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';

interface InquirySectionProps {
  preselectedTopic: string;
}

interface InquiryFormState {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  interest: string;
  timeline: string;
  notes: string;
}

type FormErrors = Partial<Record<keyof InquiryFormState, string>>;

const INTEREST_OPTIONS = [
  'Heavy-Duty Freight & Haulage',
  'Intercity & Charter Bus Transport',
  'Commercial Fleet Investment',
  'Dispatch & Preventive Maintenance',
  'General Partnership / Founding Inquiry',
];

const TIMELINE_OPTIONS = [
  'Immediate Dispatch / Charter',
  'Within 1–3 Months',
  '3–6 Month Fleet Partnership',
];

export function InquirySection({ preselectedTopic }: InquirySectionProps) {
  const [form, setForm] = useState<InquiryFormState>({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    interest: INTEREST_OPTIONS[0],
    timeline: TIMELINE_OPTIONS[1],
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<{
    refId: string;
    name: string;
    email: string;
    interest: string;
    timeline: string;
  } | null>(null);

  useEffect(() => {
    if (!preselectedTopic) return;
    const matched = INTEREST_OPTIONS.find((opt) =>
      opt.toLowerCase().includes(preselectedTopic.toLowerCase()),
    );
    setForm((prev) => ({
      ...prev,
      interest: matched || 'General Partnership / Founding Inquiry',
      notes:
        prev.notes ||
        `Inquiry regarding: ${preselectedTopic}. Please share next steps and partnership details.`,
    }));
  }, [preselectedTopic]);

  const validate = (state: InquiryFormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!state.fullName.trim()) {
      nextErrors.fullName = 'Enter your full name.';
    }
    if (!state.email.trim()) {
      nextErrors.email = 'Enter an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) {
      nextErrors.email = 'Enter a valid email format (e.g., name@company.com).';
    }
    if (state.phone.trim() && !/^[+\d()\-\s]{7,20}$/.test(state.phone.trim())) {
      nextErrors.phone = 'Enter a valid phone number using digits and +, -, ().';
    }
    if (state.notes.trim().length < 10) {
      nextErrors.notes = 'Share brief route, cargo, or investment details (min. 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef({
      refId: `HJM-2026-${randomCode}`,
      name: form.fullName.trim(),
      email: form.email.trim(),
      interest: form.interest,
      timeline: form.timeline,
    });
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setErrors({});
    setForm({
      fullName: '',
      organization: '',
      email: '',
      phone: '',
      interest: INTEREST_OPTIONS[0],
      timeline: TIMELINE_OPTIONS[1],
      notes: '',
    });
  };

  return (
    <section id="quote" className="bg-slate-50 py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Founder Contact & Partnership Overview */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3"
                style={{ textWrap: 'balance' }}
              >
                Book Transport or Partner With HJM
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Whether you need reliable truck haulage, group bus charters, or want to
                discuss commercial fleet investment, send your inquiry below.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6 space-y-5 text-sm">
              <div>
                <div className="font-semibold text-slate-900 mb-1">
                  HJM Logistics &amp; Investment — Founder&apos;s Desk
                </div>
                <p className="text-slate-600">
                  Freight Haulage, Passenger Coaches &amp; Fleet Partnerships
                </p>
                <p className="font-mono text-xs text-slate-500 mt-1.5 tabular-figures">
                  hello@hjmlogistics.com · +254 700 000 000
                </p>
              </div>

              <div>
                <div className="font-semibold text-slate-900 mb-1">
                  Areas of Collaboration
                </div>
                <ul className="text-slate-600 space-y-1">
                  <li>Cargo contracts &amp; dedicated truck dispatch</li>
                  <li>Intercity passenger routes &amp; private bus hire</li>
                  <li>Co-investment in new commercial trucks and buses</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              {submittedRef ? (
                <div role="status" aria-live="polite" className="py-4 space-y-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-xs font-semibold text-emerald-800 mb-1">
                        Inquiry Logged
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">
                        Thank You, {submittedRef.name} ({submittedRef.refId})
                      </h3>
                      <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                        Your message regarding{' '}
                        <span className="font-medium text-slate-900">
                          {submittedRef.interest}
                        </span>{' '}
                        has been recorded. Confirmation details will be sent to{' '}
                        <span className="font-medium text-slate-900">
                          {submittedRef.email}
                        </span>
                        .
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-lg bg-slate-50 border border-slate-200 text-sm">
                    <div>
                      <dt className="text-xs text-slate-500 mb-1">Division / Topic</dt>
                      <dd className="font-medium text-slate-900">{submittedRef.interest}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500 mb-1">Target Timeline</dt>
                      <dd className="font-medium text-slate-900 tabular-figures">
                        {submittedRef.timeline}
                      </dd>
                    </div>
                  </dl>

                  <div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 border border-slate-300 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="hjm-name"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="hjm-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, fullName: e.target.value }));
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder="Jonathan Mbeba"
                        aria-invalid={Boolean(errors.fullName)}
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-700 ${
                          errors.fullName ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="hjm-org"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Company or Organization (Optional)
                      </label>
                      <input
                        id="hjm-org"
                        type="text"
                        value={form.organization}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, organization: e.target.value }))
                        }
                        placeholder="Partner / Client Business"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="hjm-email"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="hjm-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-700 ${
                          errors.email ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="hjm-phone"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Phone Number (Optional)
                      </label>
                      <input
                        id="hjm-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="+254 700 000 000"
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-700 ${
                          errors.phone ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="hjm-interest"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Service or Partnership Interest
                      </label>
                      <select
                        id="hjm-interest"
                        value={form.interest}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, interest: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-700"
                      >
                        {INTEREST_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="hjm-timeline"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Timeline
                      </label>
                      <select
                        id="hjm-timeline"
                        value={form.timeline}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, timeline: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-700"
                      >
                        {TIMELINE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="hjm-notes"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Route, Cargo, Charter, or Investment Details *
                    </label>
                    <textarea
                      id="hjm-notes"
                      rows={4}
                      value={form.notes}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, notes: e.target.value }));
                        if (errors.notes) setErrors((prev) => ({ ...prev, notes: undefined }));
                      }}
                      placeholder="Describe your cargo route, passenger bus charter request, or fleet investment questions."
                      aria-invalid={Boolean(errors.notes)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-700 ${
                        errors.notes ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.notes && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.notes}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-slate-500">
                      Direct founder inquiry for freight, buses, or fleet partnerships.
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-amber-700 hover:bg-amber-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2"
                    >
                      <span>Send Inquiry</span>
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
