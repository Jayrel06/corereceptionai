interface ProblemProps {
  onBookCall?: () => void;
}

export default function Problem({ onBookCall }: ProblemProps) {
  const problems = [
    {
      title: 'The 3am Problem',
      lossAmount: "You're losing $15,000/month",
      description: "At 3am, your customer's pipe bursts. They call you: voicemail. They call your competitor: AI answers, books emergency service, sends confirmation.",
      question: "Who gets the $2,500 emergency call?"
    },
    {
      title: 'The Moving Season Massacre',
      lossAmount: '60% of peak season calls → voicemail',
      description: "June-August brings 3x normal volume. Your receptionist handles 1 call at a time. Your AI-powered competitor handles unlimited calls simultaneously.",
      question: "Each missed call = $800-$2,500 gone forever."
    },
    {
      title: 'The Quote Speed War',
      lossAmount: '70% book with whoever quotes first',
      description: "Your process: Call back → Schedule estimate → Send quote (24-48 hours). Their AI process: Instant quote on call → Book on spot (3 minutes).",
      question: "You're losing before you even call back."
    },
    {
      title: 'The Integration Nightmare',
      lossAmount: '20 hours/week on admin tasks',
      description: "Manual data entry. Double-booking. Missed follow-ups. While you're doing paperwork, they're closing deals.",
      question: "Your time value: $100/hour. Annual loss: $96,000."
    }
  ];

  return (
    <section id="problem" className="py-20 bg-slate-50">
      <div className="max-w-container mx-auto px-6">
        {/* Headline */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-4">
            Every Day You Wait, Your Competitors Get Stronger
          </h2>
        </div>

        {/* Problem Grid */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-10 mb-16">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 border-l-4 border-orange-500 shadow-md hover:shadow-lg transition-all"
            >
              <h3 className="text-2xl font-bold text-navy mb-4">{problem.title}</h3>
              <p className="text-2xl md:text-3xl font-bold text-orange-500 mb-4">
                {problem.lossAmount}
              </p>
              <p className="text-slate-700 leading-relaxed mb-4">
                {problem.description}
              </p>
              <p className="font-bold text-navy">
                {problem.question}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center space-y-6 max-w-2xl mx-auto bg-white rounded-xl p-8 shadow-lg">
          <p className="text-2xl md:text-3xl font-bold text-navy">
            The gap widens every day. Your choice: Catch up or get left behind.
          </p>
          {onBookCall && (
            <button
              onClick={onBookCall}
              className="px-12 py-5 bg-orange-500 text-white rounded-lg font-bold text-xl hover:bg-orange-600 transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              Stop Losing. Start Winning. Book Your Audit.
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
