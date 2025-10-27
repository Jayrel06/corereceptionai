import { PhoneMissed, MousePointerClick, Clock, TrendingDown } from 'lucide-react';

export default function Problem() {
  const problems = [
    {
      icon: PhoneMissed,
      stat: '40-60% of calls go to voicemail',
      impact: '$3K-$8K lost revenue/month',
      subtext: "Every missed call is a competitor's win",
      color: 'red',
    },
    {
      icon: MousePointerClick,
      stat: '95% of visitors leave without engaging',
      impact: '$2K-$5K wasted marketing spend',
      subtext: "Your website isn't working for you",
      color: 'red',
    },
    {
      icon: Clock,
      stat: '15-25 hours/week on admin tasks',
      impact: '$600-$1,200 opportunity cost/week',
      subtext: 'Time you could spend closing deals',
      color: 'amber',
    },
    {
      icon: TrendingDown,
      stat: 'Slow follow-up = 80% lost leads',
      impact: '$4K-$10K in missed opportunities',
      subtext: 'Speed wins in service businesses',
      color: 'red',
    },
  ];

  return (
    <section id="problem" className="py-24 bg-white">
      <div className="max-w-container mx-auto px-6">
        {/* Headline */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-4">
            How Much Revenue Are You Losing Every Month?
          </h2>
          <p className="text-lg md:text-xl text-slate-600">
            Most service businesses are bleeding $5K-$15K/month from preventable problems.
          </p>
        </div>

        {/* Problem Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            const iconColor =
              problem.color === 'red'
                ? 'text-red-500'
                : problem.color === 'amber'
                ? 'text-amber-500'
                : 'text-red-500';

            return (
              <div
                key={index}
                className="bg-slate-50 rounded-xl p-6 border border-slate-200 hover:border-red-300 transition-all"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <Icon className={`w-12 h-12 ${iconColor}`} aria-hidden="true" />
                  <p className="font-bold text-navy text-lg leading-snug">{problem.stat}</p>
                  <p className="font-semibold text-red-600 text-base">{problem.impact}</p>
                  <p className="text-sm text-slate-600">{problem.subtext}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Stat */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <p className="text-2xl md:text-3xl font-bold text-teal">
            Average Service Business Loses $15,000-$35,000/Year
          </p>
          <p className="text-lg text-slate-600">From problems AI can solve in 2-8 weeks</p>
        </div>
      </div>
    </section>
  );
}
