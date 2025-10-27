import { Workflow, Phone, Shield, Sparkles } from 'lucide-react';

export default function TechnicalCredibility() {
  const capabilities = [
    {
      icon: Workflow,
      title: 'Intelligent Automation',
      body: 'Your tools talk to each other automatically. When someone books a call, it flows to your calendar, CRM, and reminder system instantly. Zero manual data entry.',
    },
    {
      icon: Phone,
      title: 'Natural Voice AI',
      body: 'Human-sounding AI that handles calls, texts, and chat. Learns from every interaction, never forgets details, and works 24/7 without breaks.',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      body: "Bank-level encryption, 99.9% uptime, and you own all your data. We build on platforms used by the world's largest companies—just adapted for small business budgets.",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-navy via-navy-light to-navy relative overflow-hidden">
      {/* Background pattern */}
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
            Built on Enterprise-Grade Technology
          </h2>
          <p className="text-lg md:text-xl text-slate-300">
            We use the same platforms trusted by Fortune 500 companies—just faster and more affordable.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon;
            return (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-teal/20 hover:border-teal hover:bg-white/10 transition-all"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-teal/20 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-teal" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{capability.title}</h3>
                  <p className="text-slate-300 leading-relaxed">{capability.body}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Meta-proof */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2 text-slate-400 italic">
            <Sparkles className="w-5 h-5 text-teal flex-shrink-0" aria-hidden="true" />
            <p className="text-sm md:text-base">
              This website? Built by us in 48 hours using the same process we use for clients. Every element you
              see—from the calculator to the forms—is what we can build for your business.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
