import { Check, Globe, MessageSquare, Calendar, ArrowRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function WebsiteAIPage() {
  const included = [
    'Custom-designed professional website',
    'Mobile-responsive across all devices',
    '24/7 AI chat assistant trained on your business',
    'Lead capture and automatic email follow-up',
    'Calendly or similar booking integration',
    'Contact forms with CRM integration',
    'Basic SEO optimization',
    'Google Analytics setup',
    '2 rounds of revisions',
  ];

  const steps = [
    {
      step: '1',
      title: 'Discovery Call',
      description: '30-minute call to understand your business, target audience, and goals.',
    },
    {
      step: '2',
      title: 'Design & Build',
      description: 'I design and build your site. You receive a preview link within 5-7 days.',
    },
    {
      step: '3',
      title: 'AI Training',
      description: 'I train the AI assistant on your services, pricing, and common questions.',
    },
    {
      step: '4',
      title: 'Launch',
      description: 'After your approval, we launch. Site goes live on your domain.',
    },
  ];

  const ownership = [
    'Full source code access',
    'Your domain, your hosting',
    'No ongoing fees (except hosting ~$20/month)',
    'Can be edited by any web developer',
    'AI assistant: $50/month after first year (optional)',
  ];

  const faqs = [
    {
      q: 'Can I update the site myself after launch?',
      a: 'Yes. The site is built with modern tools that are easy to edit. I can also provide a simple CMS or show you how to make basic updates.',
    },
    {
      q: 'What if I need changes after launch?',
      a: 'First two rounds of revisions are included during the build. After launch, I charge $100/hour for updates or you can hire any developer.',
    },
    {
      q: 'How does the AI assistant work?',
      a: "It's a chat widget on your site that answers visitor questions in real-time. It can book appointments, qualify leads, and send you notifications.",
    },
    {
      q: "What's included in the $50/month AI fee?",
      a: 'Hosting for the AI assistant, ongoing model updates, and basic support. First year is included in the build price.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6" style={{ backgroundColor: 'var(--navy-primary)', color: 'white' }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div
              className="p-4 rounded-2xl"
              style={{ backgroundColor: 'rgba(49, 130, 206, 0.2)' }}
            >
              <Globe className="w-12 h-12" style={{ color: 'var(--blue-accent)' }} />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6">Website + AI Assistant</h1>
          <p className="text-xl mb-8" style={{ color: 'var(--gray-light)' }}>
            Professional website that works 24/7 to capture leads, answer questions, and book appointments—even when you're not available.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" size="lg">
              Get Started
            </Button>
            <Button href="/services" variant="outline" size="lg">
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 px-6" style={{ backgroundColor: 'var(--gray-light)' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: 'var(--navy-primary)' }}>
            What's Included
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {included.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <Check className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: 'var(--success-green)' }} />
                <span style={{ color: 'var(--gray-dark)' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6" style={{ backgroundColor: 'white' }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: 'var(--navy-primary)' }}>
            How It Works
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-white"
                  style={{ backgroundColor: 'var(--blue-accent)' }}
                >
                  {step.step}
                </div>
                <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--navy-primary)' }}>
                  {step.title}
                </h3>
                <p className="text-sm" style={{ color: 'var(--gray-dark)' }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Own */}
      <section className="py-20 px-6" style={{ backgroundColor: 'var(--gray-light)' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: 'var(--navy-primary)' }}>
            What You Own
          </h2>
          <Card variant="bordered">
            <ul className="space-y-4">
              {ownership.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: 'var(--success-green)' }} />
                  <span style={{ color: 'var(--gray-dark)' }}>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6" style={{ backgroundColor: 'white' }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6" style={{ color: 'var(--navy-primary)' }}>
            Pricing
          </h2>
          <Card variant="elevated" className="p-12">
            <div className="text-6xl font-bold mb-4" style={{ color: 'var(--navy-primary)' }}>
              $2,500-5,000
            </div>
            <p className="text-xl mb-8" style={{ color: 'var(--gray-dark)' }}>
              One-time fee. Delivered in 1-2 weeks.
            </p>
            <div className="space-y-2 mb-8 text-left">
              <p className="text-sm" style={{ color: 'var(--gray-dark)' }}>
                + AI Assistant: $50/month (first year included)
              </p>
              <p className="text-sm" style={{ color: 'var(--gray-dark)' }}>
                + Hosting: ~$20/month (you pay directly)
              </p>
              <p className="text-sm" style={{ color: 'var(--gray-dark)' }}>
                + Domain: ~$15/year (you pay directly)
              </p>
            </div>
            <Button href="/contact" size="lg" className="w-full">
              Get Your Custom Quote
            </Button>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6" style={{ backgroundColor: 'var(--gray-light)' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: 'var(--navy-primary)' }}>
            Common Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} variant="bordered">
                <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--navy-primary)' }}>
                  {faq.q}
                </h3>
                <p style={{ color: 'var(--gray-dark)' }}>{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6" style={{ backgroundColor: 'var(--navy-primary)', color: 'white' }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8" style={{ color: 'var(--gray-light)' }}>
            Book a free 30-minute call to discuss your project. No pressure, just a conversation about what you need.
          </p>
          <Button href="/contact" size="lg">
            Book Free Strategy Call
          </Button>
        </div>
      </section>
    </div>
  );
}
