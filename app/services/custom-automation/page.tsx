import { Check, Zap } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function CustomAutomationPage() {
  return (
    <div className="min-h-screen">
      <section className="pt-32 pb-20 px-6" style={{ backgroundColor: 'var(--navy-primary)', color: 'white' }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-2xl" style={{ backgroundColor: 'rgba(49, 130, 206, 0.2)' }}>
              <Zap className="w-12 h-12" style={{ color: 'var(--blue-accent)' }} />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6">Custom Automation</h1>
          <p className="text-xl mb-8" style={{ color: 'var(--gray-light)' }}>
            Build exactly what your business needs. Custom workflows that connect your tools, eliminate repetitive tasks, and scale your operations.
          </p>
          <Button href="/contact" size="lg">Get Started</Button>
        </div>
      </section>

      <section className="py-20 px-6" style={{ backgroundColor: 'var(--gray-light)' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: 'var(--navy-primary)' }}>
            Common Use Cases
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              'Automated invoice generation and follow-up',
              'Job scheduling and dispatch automation',
              'Customer onboarding sequences',
              'Review request workflows',
              'Inventory and supply ordering',
              'Team coordination and notifications',
              'Data sync between your tools',
              'Reporting and analytics dashboards',
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <Check className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: 'var(--success-green)' }} />
                <span style={{ color: 'var(--gray-dark)' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6" style={{ backgroundColor: 'white' }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: 'var(--navy-primary)' }}>
            How It Works
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Discovery', desc: 'We map your current workflow and identify bottlenecks.' },
              { step: '2', title: 'Design', desc: 'I design the automation and show you exactly how it will work.' },
              { step: '3', title: 'Build', desc: 'I build and test the system with your real data.' },
              { step: '4', title: 'Deploy', desc: 'You approve, we launch. I train your team and provide documentation.' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-white"
                  style={{ backgroundColor: 'var(--blue-accent)' }}
                >
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--navy-primary)' }}>
                  {item.title}
                </h3>
                <p className="text-sm" style={{ color: 'var(--gray-dark)' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6" style={{ backgroundColor: 'var(--gray-light)' }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6" style={{ color: 'var(--navy-primary)' }}>
            Pricing
          </h2>
          <Card variant="elevated" className="p-12">
            <div className="text-6xl font-bold mb-4" style={{ color: 'var(--navy-primary)' }}>
              Custom Quote
            </div>
            <p className="text-xl mb-8" style={{ color: 'var(--gray-dark)' }}>
              Depends on complexity. Most projects: $2,000-10,000. Timeline: 1-4 weeks.
            </p>
            <Button href="/contact" size="lg" className="w-full">
              Book Free Strategy Call
            </Button>
          </Card>
        </div>
      </section>

      <section className="py-20 px-6" style={{ backgroundColor: 'var(--navy-primary)', color: 'white' }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Automate Your Operations?</h2>
          <p className="text-xl mb-8" style={{ color: 'var(--gray-light)' }}>
            Book a free call to discuss what you need. I'll show you exactly how it can work for your business.
          </p>
          <Button href="/contact" size="lg">Book Free Strategy Call</Button>
        </div>
      </section>
    </div>
  );
}
