import { Search, FileText, Settings, Rocket } from 'lucide-react';

export default function Solution() {
  const steps = [
    {
      icon: Search,
      number: '01',
      title: 'Free Strategy Call',
      description:
        '30-minute conversation where we analyze your workflows and identify 8-12 automation opportunities ranked by ROI. No fluff, no sales pitch.',
      timeline: 'Day 0',
      investment: null,
    },
    {
      icon: FileText,
      number: '02',
      title: 'Custom Roadmap',
      description:
        'within 1-2 weeks, you get a detailed report showing where AI saves time + makes money. We prioritize the highest-ROI opportunities first.',
      timeline: '2-3 days',
      investment: '$2,500-$5,000 (for full assessment)',
    },
    {
      icon: Settings,
      number: '03',
      title: 'We Build Your System',
      description:
        "Whether it's a high-converting website, AI receptionist, or custom automation—we build it fast. You review and approve every step.",
      timeline: '1-6 weeks (depends on scope)',
      investment: '$1,000-$10,000',
    },
    {
      icon: Rocket,
      number: '04',
      title: 'Deploy & Monitor',
      description:
        'System goes live. We monitor performance, fix bugs, and optimize based on real data. You get 30 days of white-glove support.',
      timeline: 'Ongoing',
      investment: '$200-$500/month (optional)',
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-gradient-to-br from-navy via-navy-light to-navy relative overflow-hidden">
      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(to right, #06b6d4 1px, transparent 1px),
            linear-gradient(to bottom, #06b6d4 1px, transparent 1px)
          `,
          backgroundSize: '3rem 3rem'
        }}
      ></div>

      <div className="relative max-w-container mx-auto px-6">
        {/* Headline */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            AI That Actually Works—In Your Business, In Weeks
          </h2>
          <p className="text-lg md:text-xl text-slate-300">
            From strategy call to working system, we move fast.
          </p>
        </div>

        {/* Timeline */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLastStep = index === steps.length - 1;

            return (
              <div key={index} className="relative">
                {/* Connector Line (desktop only) */}
                {!isLastStep && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 border-t-2 border-dashed border-teal/30 -ml-4"></div>
                )}

                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-teal/20 hover:border-teal hover:bg-white/10 transition-all">
                  <div className="space-y-4">
                    {/* Icon and Number Badge */}
                    <div className="flex items-start justify-between">
                      <div className="w-14 h-14 rounded-full bg-teal/20 flex items-center justify-center ring-4 ring-teal/10">
                        <Icon className="w-7 h-7 text-teal" aria-hidden="true" />
                      </div>
                      <span className="text-sm font-bold text-slate-500">{step.number}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white">{step.title}</h3>

                    {/* Description */}
                    <p className="text-slate-300 leading-relaxed text-sm">{step.description}</p>

                    {/* Timeline */}
                    <div className="pt-2">
                      <span className="inline-block px-3 py-1 rounded-full bg-teal/10 text-teal text-xs font-semibold">
                        {step.timeline}
                      </span>
                    </div>

                    {/* Investment */}
                    {step.investment && (
                      <p className="text-sm text-slate-400 font-medium">
                        Investment: {step.investment}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
