'use client';

import { useEffect, useState } from 'react';
import { Check, Zap, Target, Calculator, Calendar, TrendingUp, Shield, Clock } from 'lucide-react';

interface HeroProps {
  onBookCall: () => void;
  onCalculate: () => void;
}

export default function Hero({ onBookCall, onCalculate }: HeroProps) {
  const [currentTickerIndex, setCurrentTickerIndex] = useState(0);

  const tickerMessages = [
    "Moving company in Dallas just recovered $12K in missed calls this month",
    "HVAC company in Phoenix: 95% call capture rate, up from 40%",
    "Roofing contractor in Orlando: $340K recovered after storm season",
    "Plumbing company in Denver: 23x faster emergency dispatch",
    "Legal firm in Atlanta: 40% more consultations booked"
  ];

  useEffect(() => {
    // Load Calendly widget script for embedded calendar
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    // Rotate ticker messages
    const interval = setInterval(() => {
      setCurrentTickerIndex((prev) => (prev + 1) % tickerMessages.length);
    }, 4000);

    return () => {
      // Cleanup script on unmount
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      {/* Urgency Banner - NO EMOJI */}
      <div className="bg-teal-500 text-white py-3 px-6 text-center font-semibold">
        Limited: Only 3 spots left for December
      </div>

      <section id="hero" className="relative pt-20 pb-24 md:pt-32 md:pb-32 overflow-hidden min-h-screen flex items-center">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-white opacity-95"></div>

        {/* Grid Pattern Overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(to right, #14b8a6 1px, transparent 1px),
              linear-gradient(to bottom, #14b8a6 1px, transparent 1px)
            `,
            backgroundSize: '4rem 4rem'
          }}
        ></div>

        <div className="relative max-w-container mx-auto px-6 w-full">
          <div className="text-center mb-16">
            {/* Trust Signal Above Headline */}
            <p className="uppercase tracking-wider text-sm text-slate-600 mb-6">
              Trusted by 50+ Moving, HVAC, Roofing & Plumbing Companies
            </p>

            {/* Main Headline - SHORTER */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-navy-900 mb-6">
              Your Competitors Use AI.
              <br />
              <span className="text-teal-500">You're Still Using Voicemail.</span>
            </h1>

            {/* Subheadline - CONCISE */}
            <p className="text-lg md:text-xl text-slate-700 font-normal leading-relaxed max-w-4xl mx-auto mb-8">
              AI systems that capture every lead, automate operations, and scale revenue.
              Built in days, not months. <strong className="text-navy-900">Average ROI: 425% Year 1.</strong>
            </p>

            {/* Social Proof Ticker - NO EMOJI */}
            <div className="bg-teal-50 border border-teal-200 rounded-lg p-4 mb-8 max-w-3xl mx-auto">
              <div className="flex items-center justify-center gap-3 text-teal-900">
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
                <span className="font-semibold">LIVE:</span>
                <span className="text-sm md:text-base text-slate-700">{tickerMessages[currentTickerIndex]}</span>
              </div>
            </div>

            {/* Dual CTA Strategy */}
            <div className="flex flex-col sm:flex-row gap-5 justify-center mb-10">
              <button
                onClick={onBookCall}
                className="flex flex-col items-center justify-center px-10 py-5 bg-teal-500 text-white rounded-lg font-bold text-lg hover:bg-teal-600 transition-all shadow-lg hover:shadow-xl hover:scale-105"
                aria-label="Book Your Free AI Audit"
              >
                <span className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" aria-hidden="true" />
                  Book Your Free AI Audit
                </span>
                <span className="text-sm opacity-90 mt-1">(30-min call, no sales pitch)</span>
              </button>
              <button
                onClick={onCalculate}
                className="flex flex-col items-center justify-center px-10 py-5 bg-transparent border-2 border-navy-900 text-navy-900 rounded-lg font-bold text-lg hover:bg-navy-900 hover:text-white transition-all"
                aria-label="Calculate Your Lost Revenue"
              >
                <span className="flex items-center gap-2">
                  <Calculator className="w-5 h-5" aria-hidden="true" />
                  Calculate Lost Revenue
                </span>
                <span className="text-sm opacity-90 mt-1">(takes 30 seconds)</span>
              </button>
            </div>

            {/* Immediate Value Prop Grid - NO EMOJI */}
            <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-12">
              <div className="bg-slate-100 border border-teal-200 rounded-lg p-5 text-center">
                <Clock className="w-8 h-8 text-teal-500 mx-auto mb-2" />
                <p className="font-bold text-navy-900 mb-1">Live in 48 Hours</p>
                <p className="text-sm text-slate-600">AI reception starts tomorrow</p>
              </div>
              <div className="bg-slate-100 border border-teal-200 rounded-lg p-5 text-center">
                <Shield className="w-8 h-8 text-teal-500 mx-auto mb-2" />
                <p className="font-bold text-navy-900 mb-1">You Own Everything</p>
                <p className="text-sm text-slate-600">No vendor lock-in, ever</p>
              </div>
              <div className="bg-slate-100 border border-teal-200 rounded-lg p-5 text-center">
                <TrendingUp className="w-8 h-8 text-teal-500 mx-auto mb-2" />
                <p className="font-bold text-navy-900 mb-1">Direct Founder Access</p>
                <p className="text-sm text-slate-600">Work directly with Jason</p>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="text-center text-slate-400 text-sm animate-bounce">
            See how much revenue you're losing
          </div>
        </div>
      </section>
    </>
  );
}
