'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'How is this different from hiring a receptionist?',
      answer:
        'Traditional receptionist: $30K-$40K/year + benefits + time off. AI receptionist: $3,400/year, works 24/7, never sick, handles unlimited call volume. Plus, it connects with your scheduling system automatically—no manual data entry. You get consistency and scalability a human can\'t match.',
    },
    {
      question: "What if customers don't like talking to AI?",
      answer:
        "Modern voice AI sounds natural—most callers don't realize it's AI. But more importantly: 60% of your calls currently go unanswered. Customers prefer talking to AI over voicemail 100% of the time. For complex issues, AI transfers to you with full context. We've never had a client lose business because of AI—only gain it.",
    },
    {
      question: 'How long until I see ROI?',
      answer:
        "Most clients break even in 3-6 months. Example: If you're missing 40 calls/month at $5K average job value and 20% close rate, that's $40K/year in lost revenue. Our $11K first-year investment pays for itself in quarter one. Websites often pay for themselves with 1-2 additional customers.",
    },
    {
      question: 'Do I need to be technical to use this?',
      answer:
        'No. We build it, train it, and maintain it. You interact through a simple dashboard. If something breaks, we fix it—usually within hours. Think of us as your AI operations department. You focus on running your business, we handle the technology.',
    },
    {
      question: "What if it doesn't work for my business?",
      answer:
        "We start every engagement with a strategy call where we analyze your specific workflows. If we can't identify at least 3 high-ROI automation opportunities, we tell you honestly—it's not a fit. For full assessments ($2,500-$5,000), if we can't find clear value, we refund 100%. No fluff, only build what drives revenue.",
    },
    {
      question: 'Can you really build a website like this for $1,000-$3,000?',
      answer:
        'Yes. This exact website was built quickly and efficiently. We use efficient processes and proven templates customized for your business. You get: mobile-optimized design, AI chatbot, ROI calculator, contact forms that convert, and full training. It\'s not a $50K custom agency build—it\'s a focused, conversion-optimized site that pays for itself quickly. Perfect for service businesses that need results, not endless revisions.',
    },
    {
      question: 'Why should I trust a new company with no client logos?',
      answer:
        "Fair question. Here's our honest answer: We're new because Jason just launched after building these systems for his own businesses. You're getting the founder's full attention—not a junior team member. We're taking only 3 clients this month so we can deliver exceptional results. And we back everything with guarantees: if we can't find ROI opportunities, you get refunded. Early adopters often get the best service because we're obsessed with proving ourselves.",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        {/* Headline */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-4">
            Common Questions from Business Owners
          </h2>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`bg-white rounded-xl border-2 transition-all ${
                  isOpen ? 'border-teal shadow-lg' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-slate-50 rounded-xl transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="text-lg font-bold text-navy pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-6 h-6 text-teal flex-shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="px-8 pb-6">
                    <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
