import { User, Code2, Zap } from 'lucide-react';

export default function SocialProof() {
  const cards = [
    {
      icon: User,
      title: 'Founder-Led Consulting',
      body: "Jason builds every system personally. You're working with the engineer, not a sales team. Every line of code, every workflow, every integration.",
    },
    {
      icon: Code2,
      title: 'Built on Proven Technology',
      body: 'We use the same enterprise automation platforms that power Fortune 500 companies—adapted for small business budgets and timelines. You own everything we build.',
    },
    {
      icon: Zap,
      title: 'Fast, Affordable, Effective',
      body: "Websites in 1-2 weeks. AI systems in 2-8 weeks. Pricing that makes sense for small businesses. If we can't find 3+ high-ROI opportunities, full refund.",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-container mx-auto px-6">
        {/* Headline */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
            Built by Automation Experts, For Business Owners
          </h2>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-all hover:-translate-y-1 border border-slate-200 hover:border-teal"
              >
                <div className="flex flex-col items-start space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-teal/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-teal" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-navy">{card.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{card.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
