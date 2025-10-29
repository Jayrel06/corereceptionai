'use client';
import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const faqs = [
    {
      category: 'Getting Started',
      questions: [
        { q: 'How do I know which service I need?', a: 'Book a free strategy call. I will help you identify which automation will have the biggest impact on your business. Most clients start with either the AI Receptionist ($200/month) or a Website + AI Assistant ($2,500-5,000).' },
        { q: 'How long does implementation take?', a: 'AI Receptionist: 1-2 weeks. Website + AI: 1-2 weeks. Lead Scoring: 3-5 days. Custom Automation: 1-4 weeks depending on complexity.' },
        { q: 'Do I need to sign a long-term contract?', a: 'No. The AI Receptionist is month-to-month. Everything else is a one-time fee with no ongoing obligations.' },
      ],
    },
    {
      category: 'Pricing & Payment',
      questions: [
        { q: 'What forms of payment do you accept?', a: 'Bank transfer, credit card, or PayPal. For projects over $5,000, I can split payment into milestones.' },
        { q: 'Are there any hidden fees?', a: 'No hidden fees. The quoted price includes everything: implementation, training, and ongoing support. The only additional costs are third-party services you choose to use (like AI API credits or phone systems), which you pay directly to those providers.' },
        { q: 'Can I get a refund if I am not satisfied?', a: 'For one-time projects, we do milestone-based payment. You approve each stage before paying. For monthly services like AI Receptionist, cancel anytime with no penalty.' },
      ],
    },
    {
      category: 'Technical',
      questions: [
        { q: 'What if I already have a website?', a: 'I can add AI chat to your existing site, or we can rebuild if needed. I will evaluate what makes sense during our call.' },
        { q: 'Can you integrate with my existing tools?', a: 'Yes. I work with most common CRMs, calendars, and business tools (Salesforce, HubSpot, Google Calendar, Calendly, etc.). If you use something specific, ask during our call.' },
        { q: 'What happens if something breaks?', a: 'I provide 30 days of free support after launch. After that, I am available at $100/hour for fixes or updates.' },
      ],
    },
    {
      category: 'About the Service',
      questions: [
        { q: 'Are you an agency or a solo consultant?', a: 'Solo consultant. It is just me, Jason. Everything I build for you, I build myself. No outsourcing, no junior developers.' },
        { q: 'Do you have a portfolio or case studies?', a: 'Every system I build is custom, so I don\'t have public case studies. However, CoreReceptionAI itself runs on these exact systems—AI website creation, automated chatbots, lead generation workflows, and more. I use what I sell. During the strategy call, I can show you how these systems work and how they\'d apply to your business.' },
        { q: 'What industries do you work with?', a: 'Primarily service businesses: moving companies, HVAC, roofing, plumbing, legal, consulting. If you book appointments and answer calls, these systems will work for you.' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section - Thin Navy Stripe */}
      <section className="py-16" style={{ backgroundColor: '#0f172a' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-block mb-4">
            <span className="text-sm font-medium tracking-wider uppercase" style={{ color: '#D4AF37' }}>
              Support
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-300">
            Everything you need to know about working with CoreReceptionAI
          </p>
        </div>
      </section>


      {/* FAQ Accordion */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {faqs.map((section, sIndex) => (
              <div key={sIndex}>
                <div className="mb-6 pb-4" style={{ borderBottom: '2px solid #D4AF37' }}>
                  <h2 className="text-2xl md:text-3xl font-bold" style={{ color: '#0f172a' }}>
                    {section.category}
                  </h2>
                </div>
                <div className="space-y-4">
                  {section.questions.map((faq, qIndex) => {
                    const index = `${sIndex}-${qIndex}`;
                    const isOpen = openIndex === index;
                    
                    return (
                      <div key={qIndex} className="group mb-3">
                        <button
                          onClick={() => setOpenIndex(isOpen ? null : index)}
                          className="w-full flex items-center justify-between p-6 bg-white rounded-xl border-2 border-slate-200 hover:border-[#D4AF37] hover:shadow-lg transition-all duration-300 text-left"
                        >
                          <span className="text-lg font-semibold text-slate-900 pr-8">
                            {faq.q}
                          </span>
                          <ChevronDown 
                            className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${
                              isOpen ? 'rotate-180 text-[#D4AF37]' : 'text-slate-400'
                            }`}
                          />
                        </button>
                        
                        <div 
                          className={`overflow-hidden transition-all duration-300 ${
                            isOpen ? 'max-h-96 opacity-100 mt-2' : 'max-h-0 opacity-0'
                          }`}
                        >
                          <div className="p-6 bg-gradient-to-br from-gray-50 to-white rounded-b-xl border-2 border-t-0 border-gray-200 mt-[-8px]">
                            <p className="text-gray-700 text-base leading-relaxed">{faq.a}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Navy Gradient */}
      <section className="bg-gradient-to-r from-[#0A1628] to-[#1a2942] py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Still have questions?
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Book a free 30-minute call and I will answer all your questions.
          </p>
          <Link 
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-[#0A1628] rounded-lg font-semibold hover:shadow-glow transition-all"
          >
            Book Free Strategy Call →
          </Link>
        </div>
      </section>
    </div>
  );
}
