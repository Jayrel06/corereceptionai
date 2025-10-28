'use client';

import { Check, Phone, Workflow, Rocket, ArrowRight, Shield, TrendingUp, Clock } from 'lucide-react';

interface ServicesProps {
  onBookCall?: () => void;
}

export default function Services({ onBookCall }: ServicesProps) {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-container mx-auto px-6">
        {/* Headline */}
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-4">
            The Only AI Consulting Firm That Starts at $200/Month
          </h2>
          <p className="text-lg md:text-xl text-slate-600">
            Because we're confident our results will make you want more.
          </p>
        </div>

        {/* Tier Progression */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-16 max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-center p-4 bg-slate-50 rounded-lg min-w-[150px]">
            <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xl mb-2">1</div>
            <div className="font-bold text-navy mb-1">Prove Value</div>
            <div className="text-sm text-slate-600">($200/mo)</div>
          </div>
          <ArrowRight className="w-6 h-6 text-slate-400 hidden md:block" />
          <div className="flex flex-col items-center text-center p-4 bg-slate-50 rounded-lg min-w-[150px]">
            <div className="w-12 h-12 rounded-full bg-teal text-white flex items-center justify-center font-bold text-xl mb-2">2</div>
            <div className="font-bold text-navy mb-1">Automate Workflows</div>
            <div className="text-sm text-slate-600">($5K-$15K)</div>
          </div>
          <ArrowRight className="w-6 h-6 text-slate-400 hidden md:block" />
          <div className="flex flex-col items-center text-center p-4 bg-slate-50 rounded-lg min-w-[150px]">
            <div className="w-12 h-12 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-xl mb-2">3</div>
            <div className="font-bold text-navy mb-1">Transform Operations</div>
            <div className="text-sm text-slate-600">($10K-$50K)</div>
          </div>
          <ArrowRight className="w-6 h-6 text-slate-400 hidden md:block" />
          <div className="flex flex-col items-center text-center p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border-2 border-yellow-400 min-w-[150px]">
            <div className="text-3xl mb-2">🏆</div>
            <div className="font-bold text-navy mb-1">Market Leader</div>
            <div className="text-sm text-emerald-600 font-semibold">(425% ROI)</div>
          </div>
        </div>

        {/* Tier Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Phase 1: Foundation */}
          <div className="relative bg-white border-2 border-emerald-500 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-emerald-500 text-white px-6 py-1 rounded-full text-sm font-bold">
              LOWEST RISK
            </div>

            <h3 className="text-2xl font-bold text-navy mt-4 mb-3">Phase 1: AI Reception Foundation</h3>
            <div className="mb-6">
              <span className="text-4xl font-bold text-orange-500">$200</span>
              <span className="text-slate-600">/month</span>
            </div>

            {/* ROI Highlight */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <p className="font-bold text-navy mb-2">Typical Results:</p>
              <ul className="text-sm text-slate-700 space-y-1">
                <li>• Captures 30-50 missed calls/month</li>
                <li>• Worth $5K-$15K in revenue</li>
                <li>• Pays for itself with ONE recovered job</li>
              </ul>
            </div>

            <h4 className="font-bold text-navy mb-3">You Get:</h4>
            <ul className="space-y-3 mb-6">
              {[
                '24/7 AI receptionist (unlimited calls)',
                'Natural voice (customers won\'t know)',
                'Appointment scheduling',
                'Lead qualification',
                'Text confirmations',
                'Live transfer for VIP calls',
                'Weekly performance reports',
                'Direct access to Jason'
              ].map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                  <Check className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {/* Guarantee */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mb-4">
              <p className="text-sm font-bold text-emerald-800 mb-1">🛡️ Zero-Risk Guarantee:</p>
              <p className="text-xs text-slate-700">Cancel anytime. No contracts. If you don't recover 5x your investment in 90 days, we refund everything.</p>
            </div>

            <p className="text-sm italic text-slate-600 mb-6">
              "Start here. 87% of clients upgrade within 6 months after seeing results."
            </p>

            {onBookCall && (
              <button
                onClick={onBookCall}
                className="w-full px-6 py-4 bg-emerald-500 text-white rounded-lg font-bold hover:bg-emerald-600 transition-all shadow-md hover:shadow-lg"
              >
                Start AI Reception Today
                <div className="text-sm font-normal mt-1">Setup in 48 hours</div>
              </button>
            )}
          </div>

          {/* Phase 2: Automation */}
          <div className="relative bg-white border-2 border-teal rounded-xl p-8 shadow-lg hover:shadow-xl transition-all">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-teal text-white px-6 py-1 rounded-full text-sm font-bold">
              MOST POPULAR
            </div>

            <h3 className="text-2xl font-bold text-navy mt-4 mb-3">Phase 2: Workflow Automation</h3>
            <div className="mb-6">
              <span className="text-4xl font-bold text-orange-500">$5K-$15K</span>
              <span className="text-slate-600 block text-sm mt-1">+ $300-$500/mo operations</span>
            </div>

            {/* ROI Highlight */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="font-bold text-navy mb-2">Typical Results:</p>
              <ul className="text-sm text-slate-700 space-y-1">
                <li>• Save 15-25 hours/week</li>
                <li>• $25K-$75K annual value</li>
                <li>• ROI in 2-6 months</li>
              </ul>
            </div>

            <h4 className="font-bold text-navy mb-3">You Get:</h4>
            <ul className="space-y-3 mb-6">
              {[
                'Full workflow audit (find $$$ leaks)',
                'Custom automation build',
                'CRM/scheduling integration',
                'Automated follow-ups',
                'Lead scoring & routing',
                'Real-time reporting',
                'Everything from Phase 1',
                'Ongoing optimization'
              ].map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                  <Check className="w-5 h-5 text-teal flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <p className="text-sm text-slate-700">
                <strong>Perfect for:</strong> Companies doing $300K-$2M/year ready to eliminate bottlenecks
              </p>
            </div>

            {onBookCall && (
              <button
                onClick={onBookCall}
                className="w-full px-6 py-4 bg-teal text-white rounded-lg font-bold hover:bg-teal-dark transition-all shadow-md hover:shadow-lg"
              >
                Book Strategy Session
                <div className="text-sm font-normal mt-1">Discuss your workflows</div>
              </button>
            )}
          </div>

          {/* Phase 3: Transformation */}
          <div className="relative bg-gradient-to-br from-slate-50 to-orange-50 border-2 border-orange-500 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-orange-500 text-white px-6 py-1 rounded-full text-sm font-bold">
              HIGHEST ROI
            </div>

            <h3 className="text-2xl font-bold text-navy mt-4 mb-3">Phase 3: Full Transformation</h3>
            <div className="mb-6">
              <span className="text-4xl font-bold text-orange-500">$10K-$50K</span>
              <span className="text-slate-600 block text-sm mt-1">Custom scope & timeline</span>
            </div>

            {/* ROI Highlight */}
            <div className="bg-orange-100 border border-orange-300 rounded-lg p-4 mb-6">
              <p className="font-bold text-navy mb-2">Typical Results:</p>
              <ul className="text-sm text-slate-700 space-y-1">
                <li>• 425% ROI in Year 1</li>
                <li>• $100K-$500K revenue increase</li>
                <li>• Competitive advantage</li>
              </ul>
            </div>

            <h4 className="font-bold text-navy mb-3">You Get:</h4>
            <ul className="space-y-3 mb-6">
              {[
                'Complete operations audit',
                'Custom AI strategy roadmap',
                'End-to-end automation',
                'Industry-specific AI tools',
                'Team training & SOPs',
                'Competitive intelligence',
                'Everything from Phase 1 & 2',
                'Quarterly optimization'
              ].map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                  <Check className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="bg-orange-100 border border-orange-300 rounded-lg p-4 mb-4">
              <p className="text-sm text-slate-700">
                <strong>Perfect for:</strong> $1M-$10M+ companies ready to dominate their market
              </p>
            </div>

            {onBookCall && (
              <button
                onClick={onBookCall}
                className="w-full px-6 py-4 bg-orange-500 text-white rounded-lg font-bold hover:bg-orange-600 transition-all shadow-md hover:shadow-lg"
              >
                Book Transformation Call
                <div className="text-sm font-normal mt-1">Limited availability</div>
              </button>
            )}
          </div>
        </div>

        {/* Bottom Trust Section */}
        <div className="bg-slate-50 rounded-xl p-8 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-navy text-center mb-8">
            Why Service Businesses Choose CoreReceptionAI
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <Clock className="w-12 h-12 text-teal mx-auto mb-3" />
              <p className="font-bold text-navy mb-2">Fast Implementation</p>
              <p className="text-sm text-slate-600">Start seeing results in days, not months</p>
            </div>
            <div className="text-center">
              <Shield className="w-12 h-12 text-teal mx-auto mb-3" />
              <p className="font-bold text-navy mb-2">You Own Everything</p>
              <p className="text-sm text-slate-600">No vendor lock-in. All systems are yours.</p>
            </div>
            <div className="text-center">
              <TrendingUp className="w-12 h-12 text-teal mx-auto mb-3" />
              <p className="font-bold text-navy mb-2">Proven ROI</p>
              <p className="text-sm text-slate-600">Average 425% return in first year</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
