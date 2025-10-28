'use client';

import { Globe, Phone, Target, Zap } from 'lucide-react';
import { useState } from 'react';

export default function Services() {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const services = [
    {
      icon: Globe,
      title: 'Website + AI Assistant',
      badge: 'Most Popular',
      featured: true,
      sectionId: 'website-ai',
      description:
        'Professional, mobile-optimized website that converts visitors into customers. Includes 24/7 AI chat assistant that answers questions and books appointments while you sleep.',
      bestFor: 'Any service business that needs more leads from their website',
      features: [
        'Mobile-first design (60% of traffic is mobile)',
        'ROI calculator customized for your services',
        'Multi-step contact forms that convert',
        'AI chatbot trained on your business',
        'Built in 1-2 weeks (like this site)',
      ],
      results: '3-5x more qualified leads from same traffic',
      investment: '$1,000-$3,000 one-time',
      ctaText: 'See Examples',
    },
    {
      icon: Phone,
      title: '24/7 AI Receptionist',
      badge: null,
      featured: false,
      sectionId: 'phone-receptionist',
      description:
        'Answers calls, qualifies leads, books appointments, sends quotes. Sounds human, works 24/7, never misses a call.',
      bestFor: 'HVAC, plumbing, roofing companies missing 20+ calls/week',
      features: [
        "Natural-sounding voice AI (most callers don't notice)",
        'Calendar integration (auto-books appointments)',
        'Lead qualification (prioritizes high-value calls)',
        'Transfer to you with full context for complex questions',
      ],
      results: '60-80% call capture rate (up from 40%)',
      investment: '$200/month + $1,000 setup',
      roi: 'Pays for itself with 1-2 recovered jobs/month',
      ctaText: 'Learn More',
    },
    {
      icon: Target,
      title: 'Automated Lead Scoring',
      badge: null,
      featured: false,
      sectionId: 'lead-scoring',
      description:
        'AI analyzes every inbound lead from web forms, calls, and emails—then prioritizes them by revenue potential so you focus on the money.',
      bestFor: 'Contractors, law firms, professional services getting 50+ leads/month',
      features: [
        'Automatic lead scoring (1-10 scale)',
        'Smart routing to right team member',
        'Instant alerts for high-value leads',
        'Integration with your existing tools',
      ],
      results: '3-5x faster response to high-value leads',
      investment: '$5,000-$8,000 build + $300/month',
      ctaText: 'Learn More',
    },
    {
      icon: Zap,
      title: 'Custom Workflow Automation',
      badge: null,
      featured: false,
      sectionId: 'workflow-automation',
      description:
        'Connect your scheduling, invoicing, and communication systems so they talk to each other. Eliminate manual data entry and repetitive follow-up tasks.',
      bestFor: 'Any business doing 10+ hours/week of admin work',
      features: [
        'Custom-built for your exact workflows',
        'Connects all your existing tools',
        'Automated follow-ups and reminders',
        'Real-time reporting and analytics',
      ],
      results: '15-25 hours saved per week (= $600-$1,200 value)',
      investment: '$5,000-$10,000 custom build',
      roi: 'Breaks even in 4-8 weeks',
      ctaText: 'Learn More',
    },
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-container mx-auto px-6">
        {/* Headline */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-4">
            Services Built to Drive Revenue, Not Just Save Time
          </h2>
          <p className="text-lg md:text-xl text-slate-600">
            Start small, scale up. Every service is designed to pay for itself.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isExpanded = expandedCard === index;

            return (
              <div
                key={index}
                className={`bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-all border-2 ${
                  service.featured
                    ? 'border-teal ring-2 ring-teal/20'
                    : 'border-slate-200 hover:border-teal'
                }`}
              >
                {/* Badge */}
                {service.badge && (
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 rounded-full bg-teal text-white text-sm font-semibold">
                      {service.badge}
                    </span>
                  </div>
                )}

                {/* Icon and Title */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-teal" aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-bold text-navy">{service.title}</h3>
                </div>

                {/* Description */}
                <p className="text-slate-600 mb-4 leading-relaxed">{service.description}</p>

                {/* Best For */}
                <div className="mb-4">
                  <p className="text-sm font-semibold text-navy mb-1">Best For:</p>
                  <p className="text-sm text-slate-600">{service.bestFor}</p>
                </div>

                {/* Features */}
                <div className="mb-4">
                  <p className="text-sm font-semibold text-navy mb-2">What You Get:</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                        <span className="text-teal mt-0.5">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Results */}
                <div className="mb-4 p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                  <p className="text-sm font-semibold text-emerald-700">Results: {service.results}</p>
                </div>

                {/* Investment */}
                <div className="mb-4">
                  <p className="text-lg font-bold text-navy">Investment: {service.investment}</p>
                  {service.roi && <p className="text-sm text-slate-600 mt-1">{service.roi}</p>}
                </div>

                {/* CTA */}
                <button
                  onClick={() => {
                    if (service.featured) {
                      setExpandedCard(isExpanded ? null : index);
                    } else {
                      scrollToSection(service.sectionId);
                    }
                  }}
                  className="w-full px-6 py-3 text-teal font-semibold hover:text-teal-dark transition-colors text-center"
                >
                  {service.ctaText} →
                </button>

                {/* Expanded Content (for "See Examples") */}
                {isExpanded && service.featured && (
                  <div className="mt-4 pt-4 border-t border-slate-200">
                    <p className="text-sm text-slate-600 italic">
                      Example: This website was built in 48 hours using our process. Every element you see is
                      what we can build for your business.
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Detail Sections for Scroll Targets */}
        <div className="mt-16 space-y-12">
          {/* Website + AI Assistant Detail */}
          <div id="website-ai" className="scroll-mt-20">
            <div className="bg-white rounded-xl p-8 shadow-md border-2 border-teal">
              <h3 className="text-2xl font-bold text-navy mb-4 flex items-center gap-3">
                <Globe className="w-8 h-8 text-teal" />
                Website + AI Assistant - Full Details
              </h3>
              <p className="text-slate-600 leading-relaxed">
                This service provides a complete digital foundation for your business with a professional, mobile-optimized
                website paired with an intelligent AI assistant that works 24/7 to convert visitors into customers.
              </p>
            </div>
          </div>

          {/* Phone Receptionist Detail */}
          <div id="phone-receptionist" className="scroll-mt-20">
            <div className="bg-white rounded-xl p-8 shadow-md border-2 border-teal">
              <h3 className="text-2xl font-bold text-navy mb-4 flex items-center gap-3">
                <Phone className="w-8 h-8 text-teal" />
                24/7 AI Receptionist - Full Details
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Never miss another call with our AI receptionist that sounds natural, qualifies leads, books appointments,
                and seamlessly transfers complex questions to your team with full context.
              </p>
            </div>
          </div>

          {/* Lead Scoring Detail */}
          <div id="lead-scoring" className="scroll-mt-20">
            <div className="bg-white rounded-xl p-8 shadow-md border-2 border-teal">
              <h3 className="text-2xl font-bold text-navy mb-4 flex items-center gap-3">
                <Target className="w-8 h-8 text-teal" />
                Automated Lead Scoring - Full Details
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Our AI analyzes every inbound lead from all sources, automatically scores them by revenue potential,
                and routes high-value opportunities to the right team members for immediate follow-up.
              </p>
            </div>
          </div>

          {/* Workflow Automation Detail */}
          <div id="workflow-automation" className="scroll-mt-20">
            <div className="bg-white rounded-xl p-8 shadow-md border-2 border-teal">
              <h3 className="text-2xl font-bold text-navy mb-4 flex items-center gap-3">
                <Zap className="w-8 h-8 text-teal" />
                Custom Workflow Automation - Full Details
              </h3>
              <p className="text-slate-600 leading-relaxed">
                We build custom integrations that connect your scheduling, invoicing, CRM, and communication tools,
                eliminating manual data entry and automating repetitive follow-ups to save 15-25 hours per week.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
