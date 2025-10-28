'use client';

import { Phone, Clock, Calculator, DollarSign } from 'lucide-react';

interface ProblemProps {
  onBookCall?: () => void;
}

export default function Problem({ onBookCall }: ProblemProps) {
  const problems = [
    {
      icon: Phone,
      gradient: 'from-red-500 to-pink-500',
      title: 'The 3am Problem',
      lossAmount: '$15,000/month lost',
      description: 'Pipe bursts. Customer calls. You: voicemail. Competitor: AI books $2,500 emergency job.',
      emphasis: 'Who gets the emergency call?'
    },
    {
      icon: Clock,
      gradient: 'from-amber-500 to-orange-500',
      title: 'Moving Season Chaos',
      lossAmount: '60% calls to voicemail',
      description: 'Peak season. 3x volume. You handle 1 call. Competitors handle unlimited.',
      emphasis: 'Each missed = $1,200 lost forever.'
    },
    {
      icon: Calculator,
      gradient: 'from-blue-500 to-cyan-500',
      title: 'Quote Speed War',
      lossAmount: '70% book fastest quote',
      description: 'You: 24-48 hour quotes. Them: 3 minute AI quotes.',
      emphasis: 'Game over before you start.'
    },
    {
      icon: DollarSign,
      gradient: 'from-purple-500 to-pink-500',
      title: 'Admin Prison',
      lossAmount: '20 hours/week wasted',
      description: 'Manual entry. Double-booking. Missed follow-ups.',
      emphasis: '$96,000/year opportunity cost.'
    }
  ];

  return (
    <section id="problem" className="py-20 bg-slate-50">
      <div className="max-w-container mx-auto px-6">
        {/* Headline */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-4">
            Stop Bleeding Money Every Day
          </h2>
        </div>

        {/* Problem Grid */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1 border border-slate-200 overflow-hidden"
              >
                {/* Decorative corner gradient */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${problem.gradient} opacity-5 group-hover:opacity-10 transition-opacity rounded-bl-full`}></div>

                {/* Icon with gradient background */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${problem.gradient} mb-6 shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-navy-900 mb-3">{problem.title}</h3>
                <p className={`text-3xl font-bold bg-gradient-to-r ${problem.gradient} bg-clip-text text-transparent mb-4`}>
                  {problem.lossAmount}
                </p>
                <p className="text-slate-600 leading-relaxed mb-4 text-base">
                  {problem.description}
                </p>
                <p className="font-bold text-navy-900 text-lg">
                  {problem.emphasis}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="relative text-center space-y-6 max-w-3xl mx-auto bg-gradient-to-br from-navy-900 via-slate-900 to-navy-900 rounded-2xl p-12 shadow-2xl overflow-hidden">
          {/* Radial background pattern */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgb(20 184 166) 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>

          <div className="relative z-10">
            <p className="text-3xl md:text-4xl font-bold text-white mb-2">
              Stop bleeding money. Start tomorrow.
            </p>
            <p className="text-slate-300 text-lg mb-8">
              See exactly how much revenue you're losing and how to capture it.
            </p>
            {onBookCall && (
              <button
                onClick={onBookCall}
                className="px-12 py-5 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl font-bold text-xl hover:from-teal-600 hover:to-teal-700 transition-all shadow-xl shadow-teal-500/25 hover:shadow-2xl hover:scale-105"
              >
                Book Your AI Audit Now
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
