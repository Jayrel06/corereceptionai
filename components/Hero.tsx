'use client';

import { useEffect, useState } from 'react';
import { Calendar, Calculator, ArrowRight, Phone, Clock, TrendingUp } from 'lucide-react';

interface HeroProps {
  onBookCall: () => void;
  onCalculate: () => void;
}

export default function Hero({ onBookCall, onCalculate }: HeroProps) {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-navy-900 to-slate-900 overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2314b8a6' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Gradient Orbs for Visual Interest */}
      <div className="absolute top-0 -left-40 w-80 h-80 bg-teal-500 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/20 rounded-full mb-6">
              <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></span>
              <span className="text-teal-400 text-sm font-medium">AI Operations Consulting</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              Your Competitors Use AI.
              <br />
              <span className="bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
                You're Still Using Voicemail.
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-xl text-slate-300 mb-8">
              AI systems that capture every lead, automate operations, and scale revenue.
              Built in days, not months.
            </p>

            {/* Key Metrics */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center p-3 bg-glass-light backdrop-blur-glass rounded-lg border border-white/20 shadow-depth-1 hover:shadow-depth-2 transition-all">
                <div className="text-2xl font-bold text-teal-400">ROI in 30 Days</div>
                <div className="text-xs text-slate-400">Avg ROI</div>
              </div>
              <div className="text-center p-3 bg-glass-light backdrop-blur-glass rounded-lg border border-white/20 shadow-depth-1 hover:shadow-depth-2 transition-all">
                <div className="text-2xl font-bold text-teal-400">48hr</div>
                <div className="text-xs text-slate-400">Setup</div>
              </div>
              <div className="text-center p-3 bg-glass-light backdrop-blur-glass rounded-lg border border-white/20 shadow-depth-1 hover:shadow-depth-2 transition-all">
                <div className="text-2xl font-bold text-teal-400">$15K</div>
                <div className="text-xs text-slate-400">Monthly Recovery</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-4 mb-8">
              <button
                onClick={onBookCall}
                className="group px-8 py-4 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl font-semibold text-lg hover:from-teal-600 hover:to-teal-700 transition-all flex items-center justify-center gap-2 shadow-glow hover:shadow-strong hover:scale-[1.02]"
              >
                <Calendar className="w-5 h-5" />
                Book Free Strategy Call
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-sm text-slate-400 text-center">
                Or email{' '}
                <a
                  href="mailto:jason@corereceptionai.com"
                  className="text-teal-400 hover:text-teal-300 underline transition-colors"
                >
                  jason@corereceptionai.com
                </a>
                {' '}for quick questions
              </p>
            </div>
          </div>

          {/* Right Column - Visual Element */}
          <div className="relative hidden lg:block h-[600px]">
            {/* Floating Card Stack */}
            <div className="relative h-full">
              {/* Card 1 - Missed Calls */}
              <div className="absolute top-0 right-0 w-64 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl transform rotate-3 hover:rotate-0 transition-all hover:scale-105">
                <Phone className="w-8 h-8 text-red-400 mb-3" />
                <div className="text-3xl font-bold text-white mb-2">47%</div>
                <div className="text-sm text-slate-300">Calls Going to Voicemail</div>
                <div className="text-xs text-red-400 mt-2">-$15,000/month</div>
              </div>

              {/* Card 2 - Response Time */}
              <div className="absolute top-32 right-16 w-64 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl transform -rotate-2 hover:rotate-0 transition-all hover:scale-105">
                <Clock className="w-8 h-8 text-amber-400 mb-3" />
                <div className="text-3xl font-bold text-white mb-2">24-48hr</div>
                <div className="text-sm text-slate-300">Quote Response Time</div>
                <div className="text-xs text-amber-400 mt-2">70% book with fastest</div>
              </div>

              {/* Card 3 - With AI */}
              <div className="absolute top-64 right-8 w-64 p-6 bg-gradient-to-br from-teal-500/20 to-blue-500/20 backdrop-blur-md rounded-2xl border border-teal-500/30 shadow-2xl transform rotate-1 hover:rotate-0 transition-all hover:scale-105">
                <TrendingUp className="w-8 h-8 text-teal-400 mb-3" />
                <div className="text-3xl font-bold text-white mb-2">ROI in 30 Days</div>
                <div className="text-sm text-slate-300">ROI with AI</div>
                <div className="text-xs text-teal-400 mt-2">+$180K annual revenue</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Trust Bar */}
        <div className="mt-20 pt-8 border-t border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-2xl font-bold text-white">1-2 weeks</div>
              <div className="text-sm text-slate-400">Website Delivery</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">100%</div>
              <div className="text-sm text-slate-400">Built by Founder</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">3</div>
              <div className="text-sm text-slate-400">Founding Client Spots</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
