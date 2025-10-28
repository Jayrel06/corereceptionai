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
    }, 5000);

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
      {/* Urgency Banner */}
      <div className="bg-orange-500 text-white py-3 px-6 text-center font-semibold">
        ⚡ Currently accepting 3 new clients for November. Book your assessment today.
      </div>

      <section id="hero" className="relative pt-20 pb-24 md:pt-32 md:pb-32 overflow-hidden min-h-screen flex items-center">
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

        <div className="relative max-w-container mx-auto px-6 w-full">
          <div className="text-center mb-16">
            {/* Trust Signal Above Headline */}
            <p className="uppercase tracking-wider text-sm text-slate-400 mb-6">
              Trusted by 50+ Moving, HVAC, Roofing & Plumbing Companies
            </p>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-white mb-6">
              Your Competitors Are Using AI to Steal Your Customers.
              <br />
              <span className="text-orange-500">We Level the Playing Field in 2-8 Weeks.</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-slate-300 font-normal leading-relaxed max-w-4xl mx-auto mb-8">
              Strategic AI consulting that transforms service businesses from overwhelmed to automated.
              Start with 24/7 AI reception ($200/mo), scale to complete transformation ($10K-$50K).
              <br />
              <strong className="text-white">Average client ROI: 425% in Year 1.</strong>
            </p>

            {/* Social Proof Ticker */}
            <div className="bg-slate-800/50 border border-teal/30 rounded-lg p-4 mb-8 max-w-3xl mx-auto">
              <div className="flex items-center justify-center gap-3 text-slate-200">
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
                <span className="font-semibold">LIVE:</span>
                <span className="text-sm md:text-base">{tickerMessages[currentTickerIndex]}</span>
              </div>
            </div>

            {/* Dual CTA Strategy */}
            <div className="flex flex-col sm:flex-row gap-5 justify-center mb-10">
              <button
                onClick={onBookCall}
                className="flex flex-col items-center justify-center px-10 py-5 bg-orange-500 text-white rounded-lg font-bold text-lg hover:bg-orange-600 transition-all shadow-lg hover:shadow-xl hover:scale-105"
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
                className="flex flex-col items-center justify-center px-10 py-5 bg-transparent border-2 border-white text-white rounded-lg font-bold text-lg hover:bg-white hover:text-navy transition-all"
                aria-label="Calculate Your Lost Revenue"
              >
                <span className="flex items-center gap-2">
                  <Calculator className="w-5 h-5" aria-hidden="true" />
                  Calculate Your Lost Revenue
                </span>
                <span className="text-sm opacity-90 mt-1">(takes 30 seconds)</span>
              </button>
            </div>

            {/* Immediate Value Prop Grid */}
            <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-12">
              <div className="bg-slate-800/30 border border-teal/20 rounded-lg p-5 text-center">
                <Clock className="w-8 h-8 text-teal mx-auto mb-2" />
                <p className="font-bold text-white mb-1">Start Tomorrow</p>
                <p className="text-sm text-slate-300">AI reception live in 48 hours</p>
              </div>
              <div className="bg-slate-800/30 border border-teal/20 rounded-lg p-5 text-center">
                <Shield className="w-8 h-8 text-teal mx-auto mb-2" />
                <p className="font-bold text-white mb-1">You Own Everything</p>
                <p className="text-sm text-slate-300">No vendor lock-in, ever</p>
              </div>
              <div className="bg-slate-800/30 border border-teal/20 rounded-lg p-5 text-center">
                <TrendingUp className="w-8 h-8 text-teal mx-auto mb-2" />
                <p className="font-bold text-white mb-1">Founder-Led</p>
                <p className="text-sm text-slate-300">Work directly with Jason</p>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="text-center text-slate-400 text-sm animate-bounce">
            ↓ See how much revenue you're losing ↓
          </div>
        </div>
      </section>
    </>
  );
}
