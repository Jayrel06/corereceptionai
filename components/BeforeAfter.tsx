import { X, Check } from 'lucide-react';

export default function BeforeAfter() {
  const withoutAI = [
    '40-60% of calls go straight to voicemail',
    'Hours spent playing phone tag with leads',
    "Website that doesn't convert (1-2% typical)",
    'Manual data entry after every call',
    'Missed leads because you responded too slow',
    'Working nights and weekends to keep up',
    "Can't scale without hiring more people",
  ];

  const withAI = [
    'AI answers 60-80% of calls 24/7',
    'Leads get instant responses (even at 2am)',
    'Website converts at 5-7% with AI chat',
    'Data flows automatically to your CRM',
    'High-value leads prioritized immediately',
    'AI handles admin while you focus on revenue',
    'Scale to $2M-$5M with same team size',
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-container mx-auto px-6">
        {/* Headline */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-4">
            What Changes When You Add AI to Your Business?
          </h2>
        </div>

        {/* Comparison Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Without AI */}
          <div className="bg-slate-100 rounded-xl p-8 border-2 border-slate-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                <X className="w-6 h-6 text-red-500" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-navy">Without AI</h3>
            </div>
            <p className="text-slate-600 mb-6 font-medium">What Most Service Businesses Deal With</p>

            <ul className="space-y-4 mb-8">
              {withoutAI.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-6 border-t border-slate-300">
              <p className="text-red-600 font-bold text-lg">
                Losing $15K-$35K/year to preventable problems
              </p>
            </div>
          </div>

          {/* With AI */}
          <div className="bg-white rounded-xl p-8 border-2 border-teal shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                <Check className="w-6 h-6 text-emerald-600" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-navy">With AI</h3>
            </div>
            <p className="text-slate-600 mb-6 font-medium">How CoreReceptionAI Clients Operate</p>

            <ul className="space-y-4 mb-8">
              {withAI.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-6 border-t border-teal/30">
              <p className="text-emerald-600 font-bold text-lg">
                Recover $25K-$60K/year + save 15-25 hours/week
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
