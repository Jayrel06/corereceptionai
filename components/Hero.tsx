'use client';

import { useEffect } from 'react';
import { Check, Zap, Target, Calculator, Calendar, Sparkles } from 'lucide-react';

interface HeroProps {
  onBookCall: () => void;
  onCalculate: () => void;
}

export default function Hero({ onBookCall, onCalculate }: HeroProps) {
  useEffect(() => {
    // Load Calendly widget script for embedded calendar
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup script on unmount
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);
  return (
    <section id="hero" className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-teal/20 opacity-95"></div>

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(to right, #06b6d4 1px, transparent 1px),
            linear-gradient(to bottom, #06b6d4 1px, transparent 1px)
          `,
          backgroundSize: '4rem 4rem'
        }}
      ></div>

      <div className="relative max-w-container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="text-white space-y-6">
            {/* Badge */}
            <div>
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-teal/20 text-teal border border-teal/30 text-sm font-semibold">
                AI Operations Consulting
              </span>
            </div>

            {/* H1 */}
            <h1 className="text-4xl md:text-5xl lg:text-hero font-extrabold leading-tight tracking-tight">
              Scale Your Service Business Without Hiring
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-slate-300 font-normal leading-relaxed">
              Custom AI systems that handle calls, qualify leads, and automate workflows—built in weeks, not months.
            </p>

            {/* Meta-proof Badge */}
            <div className="flex items-center gap-2 text-sm text-slate-400 italic">
              <Sparkles className="w-4 h-4 text-teal" aria-hidden="true" />
              <span>This Website Built by CoreReceptionAI in 48 Hours</span>
            </div>

            {/* Credibility Bullets */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal/20 flex items-center justify-center mt-0.5">
                  <Check className="w-4 h-4 text-teal" aria-hidden="true" />
                </div>
                <span className="text-slate-200 font-medium">Working AI systems in 1-8 weeks</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal/20 flex items-center justify-center mt-0.5">
                  <Zap className="w-4 h-4 text-teal" aria-hidden="true" />
                </div>
                <span className="text-slate-200 font-medium">Built on enterprise-grade automation platforms</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal/20 flex items-center justify-center mt-0.5">
                  <Target className="w-4 h-4 text-teal" aria-hidden="true" />
                </div>
                <span className="text-slate-200 font-medium">ROI-focused: Only implement what drives revenue</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button
                onClick={onBookCall}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-teal-bright text-white rounded-lg font-bold text-lg hover:bg-teal-dark transition-all shadow-lg hover:shadow-xl hover:scale-105"
                aria-label="Book Free Strategy Call"
              >
                <Calendar className="w-5 h-5" aria-hidden="true" />
                <span>Book Free Strategy Call</span>
              </button>
              <button
                onClick={onCalculate}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-bold text-lg hover:bg-white hover:text-navy transition-all"
                aria-label="Calculate Your ROI"
              >
                <Calculator className="w-5 h-5" aria-hidden="true" />
                <span>Calculate Your ROI</span>
              </button>
            </div>
          </div>

          {/* Right Column - Calendar Card */}
          <div className="bg-white rounded-xl shadow-2xl p-8 space-y-4">
            {/* Calendar Headline */}
            <h2 className="text-2xl font-bold text-navy">
              Talk to the Founder - Free 30-Min Strategy Call
            </h2>
            <p className="text-slate-600">
              No sales pitch. We'll map your highest-ROI automation opportunities.
            </p>

            {/* Calendly Inline Widget */}
            <div
              className="calendly-inline-widget"
              data-url="https://calendly.com/jasonriello-corereceptionai/30min"
              style={{ minWidth: '320px', height: '500px' }}
            />

            {/* Trust Indicators */}
            <div className="space-y-2 pt-4">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Check className="w-4 h-4 text-teal flex-shrink-0" aria-hidden="true" />
                <span>Usually respond within 2 hours</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Check className="w-4 h-4 text-teal flex-shrink-0" aria-hidden="true" />
                <span>30-minute strategy session</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Check className="w-4 h-4 text-teal flex-shrink-0" aria-hidden="true" />
                <span>No commitment required</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-amber-600 font-semibold">
                <Check className="w-4 h-4 text-amber-600 flex-shrink-0" aria-hidden="true" />
                <span>Taking 3 new clients this month</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
