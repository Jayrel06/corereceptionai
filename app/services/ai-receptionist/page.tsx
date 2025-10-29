import { Check, Phone } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function AIReceptionistPage() {
  const included = [
    '24/7 phone answering with human-like voice',
    'Automatic appointment booking to your calendar',
    'Lead qualification before routing to you',
    'Custom greetings and hold messages',
    'Call transcripts and summaries via email',
    'Integration with your existing phone number',
    'Voicemail transcription',
    'Emergency call routing protocols',
  ];

  const steps = [
    {
      step: '1',
      title: 'Setup Call',
      description: 'We configure your business details, services, pricing, and call handling preferences.',
    },
    {
      step: '2',
      title: 'Voice Training',
      description: 'AI learns your business information and common questions. You approve the responses.',
    },
    {
      step: '3',
      title: 'Go Live',
      description: 'Forward your calls or get a new number. System goes live within 1-2 weeks.',
    },
  ];

  const faqs = [
    {
      q: 'Does it sound like a robot?',
      a: 'No. The AI uses natural speech patterns and can handle complex conversations. Most callers assume they are speaking with a person.',
    },
    {
      q: 'What happens with important calls?',
      a: "You define the rules. The AI can transfer immediately for certain keywords, qualify first then transfer, or take a message and notify you.",
    },
    {
      q: 'Can it book appointments?',
      a: 'Yes. It connects to your calendar (Google Calendar, Calendly, etc.) and books appointments based on your availability.',
    },
    {
      q: "What if someone asks something it doesn't know?",
      a: "It will politely acknowledge the question, take their information, and notify you immediately. You'll get a transcript and callback number.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-20 px-6" style={{ backgroundColor: 'var(--navy-primary)', color: 'white' }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-2xl" style={{ backgroundColor: 'rgba(49, 130, 206, 0.2)' }}>
              <Phone className="w-12 h-12" style={{ color: 'var(--blue-accent)' }} />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6">AI Receptionist</h1>
          <p className="text-xl mb-8" style={{ color: 'var(--gray-light)' }}>
            Never miss another call. Answer every lead 24/7 with a system that sounds human, qualifies prospects, and books appointments automatically.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" size="lg">Get Started</Button>
            <Button href="/services" variant="outline" size="lg">View All Services</Button>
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
          <div className="grid md:grid-cols-3 gap-8">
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

      {/* Pricing */}
      <section className="py-20 px-6" style={{ backgroundColor: 'var(--gray-light)' }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6" style={{ color: 'var(--navy-primary)' }}>
            Pricing
          </h2>
          <Card variant="elevated" className="p-12">
            <div className="text-6xl font-bold mb-4" style={{ color: 'var(--navy-primary)' }}>
              $200/month
            </div>
            <p className="text-xl mb-8" style={{ color: 'var(--gray-dark)' }}>
              Includes 200 minutes/month. $1/minute after that.
            </p>
            <div className="space-y-2 mb-8 text-left">
              <p className="text-sm" style={{ color: 'var(--gray-dark)' }}>
                ✓ Setup included (48-hour turnaround)
              </p>
              <p className="text-sm" style={{ color: 'var(--gray-dark)' }}>
                ✓ No long-term contract
              </p>
              <p className="text-sm" style={{ color: 'var(--gray-dark)' }}>
                ✓ Cancel anytime
              </p>
            </div>
            <Button href="/contact" size="lg" className="w-full">
              Start Free Trial
            </Button>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6" style={{ backgroundColor: 'white' }}>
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
          <h2 className="text-4xl font-bold mb-6">Ready to Stop Missing Calls?</h2>
          <p className="text-xl mb-8" style={{ color: 'var(--gray-light)' }}>
            Start with a free trial. No setup fees, cancel anytime.
          </p>
          <Button href="/contact" size="lg">Book Free Strategy Call</Button>
        </div>
      </section>
    </div>
  );
}
