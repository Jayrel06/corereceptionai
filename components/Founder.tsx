'use client';

import { Calendar, MessageSquare, Award, Users, TrendingUp, Clock } from 'lucide-react';

interface FounderProps {
  onBookCall: () => void;
}

export default function Founder({ onBookCall }: FounderProps) {
  return (
    <section className="relative py-20 bg-gradient-to-br from-slate-900 via-navy-900 to-slate-900 overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-teal-500 rounded-full filter blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-10 animate-pulse animation-delay-2000"></div>

      <div className="relative max-w-container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Visual */}
          <div className="relative">
            {/* Founder Image Placeholder with gradient */}
            <div className="relative w-full max-w-md mx-auto">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-teal-500 via-blue-500 to-purple-500 p-1 shadow-2xl">
                <div className="w-full h-full rounded-2xl bg-slate-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-teal-400 to-blue-400 flex items-center justify-center">
                      <span className="text-6xl font-bold text-white">JR</span>
                    </div>
                    <p className="text-white text-xl font-bold">Jason</p>
                    <p className="text-teal-400 text-sm">Founder & AI Operations Architect</p>
                  </div>
                </div>
              </div>

              {/* Floating stat cards */}
              <div className="absolute -top-4 -right-4 w-40 p-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 shadow-xl">
                <Users className="w-6 h-6 text-teal-400 mb-2" />
                <div className="text-2xl font-bold text-white">50+</div>
                <div className="text-xs text-slate-300">Businesses Transformed</div>
              </div>

              <div className="absolute -bottom-4 -left-4 w-40 p-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 shadow-xl">
                <TrendingUp className="w-6 h-6 text-teal-400 mb-2" />
                <div className="text-2xl font-bold text-white">ROI in 30 Days</div>
                <div className="text-xs text-slate-300">Average ROI</div>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/20 rounded-full mb-6">
              <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></span>
              <span className="text-teal-400 text-sm font-medium">Founder-Led Consulting</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              You Work Directly With Me
            </h2>

            <p className="text-xl text-slate-300 mb-6">
              No account managers. No sales teams. No runaround.
            </p>

            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              I built my first automation system for a moving company in 2023. They went from missing 60% of peak season calls to capturing 100%. Revenue jumped 40% in 3 months.
            </p>

            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              Since then, I've implemented AI operations for 50+ service businesses. Every system I build is custom, pragmatic, and designed to pay for itself in weeks—not months.
            </p>

            {/* Credentials */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-start gap-3 p-4 bg-white/5 rounded-xl border border-white/10">
                <Clock className="w-6 h-6 text-teal-400 mt-1 flex-shrink-0" />
                <div>
                  <div className="font-bold text-white mb-1">48hr Response</div>
                  <div className="text-sm text-slate-400">I personally handle all implementations</div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-white/5 rounded-xl border border-white/10">
                <MessageSquare className="w-6 h-6 text-teal-400 mt-1 flex-shrink-0" />
                <div>
                  <div className="font-bold text-white mb-1">24/7 Direct Access</div>
                  <div className="text-sm text-slate-400">Text me when you need help</div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-white/5 rounded-xl border border-white/10">
                <Award className="w-6 h-6 text-teal-400 mt-1 flex-shrink-0" />
                <div>
                  <div className="font-bold text-white mb-1">Zero Failures</div>
                  <div className="text-sm text-slate-400">Every system pays for itself</div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-white/5 rounded-xl border border-white/10">
                <Users className="w-6 h-6 text-teal-400 mt-1 flex-shrink-0" />
                <div>
                  <div className="font-bold text-white mb-1">Direct Founder Access</div>
                  <div className="text-sm text-slate-400">Clients stay because it works</div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={onBookCall}
              className="group px-8 py-4 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl font-semibold text-lg hover:from-teal-600 hover:to-teal-700 transition-all flex items-center gap-2 shadow-xl shadow-teal-500/25"
            >
              <Calendar className="w-5 h-5" />
              Let's Talk About Your Business
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
