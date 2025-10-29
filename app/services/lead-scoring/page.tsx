import { Check, Target } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function LeadScoringPage() {
  return (
    <div className="min-h-screen">
      <section className="pt-32 pb-20 px-6" style={{ backgroundColor: 'var(--navy-primary)', color: 'white' }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-2xl" style={{ backgroundColor: 'rgba(49, 130, 206, 0.2)' }}>
              <Target className="w-12 h-12" style={{ color: 'var(--blue-accent)' }} />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6">Lead Scoring & Routing</h1>
          <p className="text-xl mb-8" style={{ color: 'var(--gray-light)' }}>
            Stop wasting time on tire-kickers. Automatically qualify every lead and route high-value opportunities to your team immediately.
          </p>
          <Button href="/contact" size="lg">Get Started</Button>
        </div>
      </section>

      <section className="py-20 px-6" style={{ backgroundColor: 'var(--gray-light)' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: 'var(--navy-primary)' }}>
            How It Works
          </h2>
          <div className="space-y-6">
            <Card variant="bordered">
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--navy-primary)' }}>
                1. Define Your Criteria
              </h3>
              <p style={{ color: 'var(--gray-dark)' }}>
                We configure rules based on project size, budget, timeline, location, or any criteria that matters to your business.
              </p>
            </Card>
            <Card variant="bordered">
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--navy-primary)' }}>
                2. Automatic Scoring
              </h3>
              <p style={{ color: 'var(--gray-dark)' }}>
                Every lead gets scored automatically based on their responses to qualification questions.
              </p>
            </Card>
            <Card variant="bordered">
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--navy-primary)' }}>
                3. Smart Routing
              </h3>
              <p style={{ color: 'var(--gray-dark)' }}>
                High-scoring leads get routed immediately to your calendar or phone. Low-scoring leads go to an automated nurture sequence.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-6" style={{ backgroundColor: 'white' }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6" style={{ color: 'var(--navy-primary)' }}>
            Pricing
          </h2>
          <Card variant="elevated" className="p-12">
            <div className="text-6xl font-bold mb-4" style={{ color: 'var(--navy-primary)' }}>
              $500-1,500
            </div>
            <p className="text-xl mb-8" style={{ color: 'var(--gray-dark)' }}>
              One-time setup. Delivered in 3-5 days.
            </p>
            <Button href="/contact" size="lg" className="w-full">
              Get Your Custom Quote
            </Button>
          </Card>
        </div>
      </section>

      <section className="py-20 px-6" style={{ backgroundColor: 'var(--navy-primary)', color: 'white' }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Focus on the Right Leads?</h2>
          <p className="text-xl mb-8" style={{ color: 'var(--gray-light)' }}>
            Let's build a system that qualifies leads automatically so you only spend time on the best opportunities.
          </p>
          <Button href="/contact" size="lg">Book Free Strategy Call</Button>
        </div>
      </section>
    </div>
  );
}
