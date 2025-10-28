'use client';

import { Check, Globe, Phone, Workflow, Rocket, ArrowRight, Shield, TrendingUp, Clock } from 'lucide-react';

interface ServicesProps {
  onBookCall?: () => void;
}

export default function Services({ onBookCall }: ServicesProps) {
  const services = [
    {
      icon: Globe,
      badge: 'FASTEST ROI',
      popular: false,
      name: 'Professional Website + AI Chat',
      price: '$1,000-$3,000',
      recurring: 'one-time',
      timeline: 'Live in 1 week',
      description: 'High-converting website with AI assistant that captures leads 24/7',
      results: [
        '3-5x more qualified leads',
        'Mobile-optimized design',
        'AI chat trained on your business',
        'ROI calculator for your industry'
      ],
      bestFor: 'Businesses with weak/no website'
    },
    {
      icon: Phone,
      badge: 'MOST POPULAR',
      popular: true,
      name: '24/7 AI Receptionist',
      price: '$1,000 setup',
      recurring: '+ $200/month',
      timeline: 'Live in 48 hours',
      description: 'Never miss another call with natural-sounding AI that books appointments',
      results: [
        '95% call capture rate',
        'Instant appointment booking',
        'Lead qualification',
        'Seamless human handoff'
      ],
      bestFor: 'Missing 20+ calls/week'
    },
    {
      icon: Workflow,
      badge: 'HIGHEST VALUE',
      popular: false,
      name: 'Workflow Automation',
      price: '$5,000-$15,000',
      recurring: 'project',
      timeline: '4-8 weeks',
      description: 'Complete automation of your customer journey and operations',
      results: [
        'Save 20+ hours/week',
        '40% faster quote-to-close',
        'Zero double-bookings',
        'Complete CRM integration'
      ],
      bestFor: 'Ready to scale operations'
    },
    {
      icon: Rocket,
      badge: 'ENTERPRISE',
      popular: false,
      name: 'Full AI Transformation',
      price: '$10,000-$50,000',
      recurring: 'custom',
      timeline: '2-6 months',
      description: 'End-to-end AI operations overhaul with ongoing optimization',
      results: [
        '30-50% efficiency gains',
        'Predictive analytics',
        'Custom AI development',
        'Dedicated success manager'
      ],
      bestFor: '$1M+ revenue businesses'
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-container mx-auto px-6">
        {/* Headline */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-4">
            Start Small. Scale Fast. Win Big.
          </h2>
          <p className="text-xl text-slate-600">
            Each service builds on the last. Start anywhere, scale everywhere.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`relative bg-white rounded-xl p-6 ${
                  service.popular
                    ? 'ring-2 ring-teal-500 shadow-xl'
                    : 'border border-slate-200 hover:shadow-lg transition-shadow'
                }`}
              >
                {service.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-teal-500 text-white text-xs font-bold rounded-full">
                    MOST POPULAR
                  </div>
                )}

                <Icon className="w-10 h-10 text-teal-500 mb-4" />
                <div className="text-xs text-slate-500 font-medium mb-2">{service.badge}</div>
                <h3 className="text-xl font-bold text-navy-900 mb-2">{service.name}</h3>
                <div className="text-2xl font-bold text-teal-500 mb-1">{service.price}</div>
                <div className="text-sm text-slate-600 mb-4">{service.recurring}</div>
                <div className="text-sm text-slate-500 mb-4">{service.timeline}</div>
                <p className="text-sm text-slate-700 mb-4">{service.description}</p>

                <ul className="space-y-2 mb-6">
                  {service.results.map((result, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700">{result}</span>
                    </li>
                  ))}
                </ul>

                <div className="text-xs text-slate-500 mb-4">Best for: {service.bestFor}</div>

                {onBookCall && (
                  <button
                    onClick={onBookCall}
                    className={`w-full py-2 rounded-lg font-semibold flex items-center justify-center gap-2 ${
                      service.popular
                        ? 'bg-teal-500 text-white hover:bg-teal-600'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Trust Section */}
        <div className="bg-slate-50 rounded-xl p-8 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-navy-900 text-center mb-8">
            Why Service Businesses Choose CoreReceptionAI
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <Clock className="w-12 h-12 text-teal-500 mx-auto mb-3" />
              <p className="font-bold text-navy-900 mb-2">Fast Implementation</p>
              <p className="text-sm text-slate-600">Start seeing results in days, not months</p>
            </div>
            <div className="text-center">
              <Shield className="w-12 h-12 text-teal-500 mx-auto mb-3" />
              <p className="font-bold text-navy-900 mb-2">You Own Everything</p>
              <p className="text-sm text-slate-600">No vendor lock-in. All systems are yours.</p>
            </div>
            <div className="text-center">
              <TrendingUp className="w-12 h-12 text-teal-500 mx-auto mb-3" />
              <p className="font-bold text-navy-900 mb-2">Proven ROI</p>
              <p className="text-sm text-slate-600">Average 425% return in first year</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
