'use client';

interface ProblemProps {
  onBookCall?: () => void;
}

export default function Problem({ onBookCall }: ProblemProps) {
  const problems = [
    {
      title: 'The 3am Problem',
      lossAmount: '$15,000/month lost',
      description: 'Pipe bursts. Customer calls. You: voicemail. Competitor: AI books $2,500 emergency job.',
      emphasis: 'Who gets the emergency call?'
    },
    {
      title: 'Moving Season Chaos',
      lossAmount: '60% calls to voicemail',
      description: 'Peak season. 3x volume. You handle 1 call. Competitors handle unlimited.',
      emphasis: 'Each missed = $1,200 lost forever.'
    },
    {
      title: 'Quote Speed War',
      lossAmount: '70% book fastest quote',
      description: 'You: 24-48 hour quotes. Them: 3 minute AI quotes.',
      emphasis: 'Game over before you start.'
    },
    {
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
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-10 mb-16">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 border-l-4 border-teal-500 shadow-md hover:shadow-lg transition-all"
            >
              <h3 className="text-2xl font-bold text-navy-900 mb-4">{problem.title}</h3>
              <p className="text-2xl md:text-3xl font-bold text-teal-500 mb-4">
                {problem.lossAmount}
              </p>
              <p className="text-slate-700 leading-relaxed mb-4">
                {problem.description}
              </p>
              <p className="font-bold text-navy-900">
                {problem.emphasis}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center space-y-6 max-w-2xl mx-auto bg-white rounded-xl p-8 shadow-lg">
          <p className="text-2xl md:text-3xl font-bold text-navy-900">
            Stop bleeding money. Start tomorrow.
          </p>
          {onBookCall && (
            <button
              onClick={onBookCall}
              className="px-12 py-5 bg-teal-500 text-white rounded-lg font-bold text-xl hover:bg-teal-600 transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              Book Your AI Audit Now
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
