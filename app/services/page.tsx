import Link from 'next/link';
import { Globe, Phone, Target, Zap, ArrowRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function ServicesPage() {
  const services = [
    {
      icon: Globe,
      title: 'Website + AI Assistant',
      description: 'Professional website with integrated AI chat assistant. Capture leads 24/7, answer questions instantly, and book appointments automatically.',
      href: '/services/website-ai',
      price: '$2,500-5,000',
      timeline: '1-2 weeks',
    },
    {
      icon: Phone,
      title: 'AI Receptionist',
      description: '24/7 phone answering service that sounds human. Never miss another call. Routes to you only for qualified opportunities.',
      href: '/services/ai-receptionist',
      price: '$200/month',
      timeline: '1-2 weeks',
    },
    {
      icon: Target,
      title: 'Lead Scoring & Routing',
      description: 'Automatically qualify incoming leads and route them to the right person. Focus your time only on high-value opportunities.',
      href: '/services/lead-scoring',
      price: '$500-1,500',
      timeline: '3-5 days',
    },
    {
      icon: Zap,
      title: 'Custom Automation',
      description: 'Build exactly what your business needs. From scheduling to invoicing to follow-ups—fully custom workflows.',
      href: '/services/custom-automation',
      price: 'Custom quote',
      timeline: '1-4 weeks',
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6" style={{ backgroundColor: 'var(--gray-light)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6" style={{ color: 'var(--navy-primary)' }}>
            AI Operations Services
          </h1>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: 'var(--gray-dark)' }}>
            Start with what you need most. Scale from there. Every service is designed to work independently or as part of a complete system.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card key={service.href} variant="bordered" className="hover:shadow-xl transition-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className="p-3 rounded-lg"
                    style={{ backgroundColor: 'rgba(49, 130, 206, 0.1)' }}
                  >
                    <Icon className="w-6 h-6" style={{ color: 'var(--blue-accent)' }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--navy-primary)' }}>
                      {service.title}
                    </h3>
                  </div>
                </div>

                <p className="mb-6" style={{ color: 'var(--gray-dark)' }}>
                  {service.description}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6 p-4 rounded-lg" style={{ backgroundColor: 'var(--gray-light)' }}>
                  <div>
                    <div className="text-sm" style={{ color: 'var(--gray-dark)' }}>Price</div>
                    <div className="font-semibold" style={{ color: 'var(--navy-primary)' }}>
                      {service.price}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm" style={{ color: 'var(--gray-dark)' }}>Timeline</div>
                    <div className="font-semibold" style={{ color: 'var(--navy-primary)' }}>
                      {service.timeline}
                    </div>
                  </div>
                </div>

                <Link
                  href={service.href}
                  className="flex items-center gap-2 font-semibold transition-colors hover:opacity-80"
                  style={{ color: 'var(--blue-accent)' }}
                >
                  Learn more
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center p-12 rounded-xl" style={{ backgroundColor: 'white' }}>
          <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--navy-primary)' }}>
            Not sure where to start?
          </h2>
          <p className="text-lg mb-6" style={{ color: 'var(--gray-dark)' }}>
            Book a free strategy call and I'll help you identify the highest-impact automation for your business.
          </p>
          <Button href="/contact" size="lg">
            Book Free Strategy Call
          </Button>
        </div>
      </div>
    </div>
  );
}
