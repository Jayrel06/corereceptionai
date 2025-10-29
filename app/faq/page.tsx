'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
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
        { q: 'Are there any hidden fees?', a: 'No. You pay for hosting/domain separately (typically $20-35/month total), but that goes directly to the provider, not me.' },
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
        { q: 'Do you have a portfolio or case studies?', a: 'CoreReceptionAI launched in November 2024, so I do not have client case studies yet. However, all these systems were built and tested in my own business over 2 years before I started offering them to clients.' },
        { q: 'What industries do you work with?', a: 'Primarily service businesses: moving companies, HVAC, roofing, plumbing, legal, consulting. If you book appointments and answer calls, these systems will work for you.' },
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section - Thin Navy Stripe */}
      <section className="bg-gradient-to-r from-[#0A1628] to-[#1a2942] py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-white text-center">
            Frequently Asked Questions
          </h1>
          <p className="text-white/80 text-center mt-2 max-w-2xl mx-auto">
            Everything you need to know about working with CoreReceptionAI
          </p>
        </div>
      </section>


      {/* FAQ Accordion */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {faqs.map((section, sIndex) => (
              <div key={sIndex}>
                <h2 className="text-2xl font-bold mb-6 text-slate-900">
                  {section.category}
                </h2>
                <div className="space-y-4">
                  {section.questions.map((faq, qIndex) => {
                    const index = `${sIndex}-${qIndex}`;
                    const isOpen = openIndex === index;
                    
                    return (
                      <div key={qIndex} className="bg-white border border-slate-200 rounded-lg overflow-hidden hover:border-primary-200 transition-all duration-200 hover-scale">
                        <button
                          onClick={() => setOpenIndex(isOpen ? null : index)}
                          className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors gpu-accelerated"
                        >
                          <span className="text-lg font-bold text-slate-900 pr-8">{faq.q}</span>
                          <ChevronDown 
                            className={`flex-shrink-0 h-5 w-5 text-primary transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-6 pb-5 pt-2">
                            <p className="text-slate-700 leading-relaxed">{faq.a}</p>
                          </div>
                        )}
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
