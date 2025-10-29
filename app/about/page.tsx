import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-20 px-6" style={{ backgroundColor: 'var(--navy-primary)', color: 'white' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">About CoreReceptionAI</h1>
          <p className="text-xl" style={{ color: 'var(--gray-light)' }}>
            AI operations consulting for service businesses. Built by a founder who spent 2 years automating his own business, now helping others do the same.
          </p>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-20 px-6" style={{ backgroundColor: 'white' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8" style={{ color: 'var(--navy-primary)' }}>
            Why CoreReceptionAI Exists
          </h2>
          <div className="space-y-6" style={{ color: 'var(--gray-dark)' }}>
            <p className="text-lg">
              I'm Jason, and I started CoreReceptionAI in November 2024 after spending two years building automation systems for my own service business.
            </p>
            <p className="text-lg">
              I wasn't trying to build an AI consulting company. I was trying to solve a problem: my business was growing, but I couldn't hire fast enough. Every call I missed was money left on the table. Every manual task was time I couldn't spend on high-value work.
            </p>
            <p className="text-lg">
              So I built systems. First, an AI phone system that answered calls 24/7. Then lead scoring to filter out tire-kickers. Then automated scheduling, follow-ups, and invoicing. Over two years, I turned what required a team of 5 into something I could run solo.
            </p>
            <p className="text-lg">
              Other business owners kept asking: "How did you build that?" After explaining it for the hundredth time, I realized I should just build it for them.
            </p>
            <p className="text-lg">
              CoreReceptionAI is me taking those same systems I built for myself and packaging them as a service. You get proven, tested automation without spending years figuring it out yourself.
            </p>
          </div>
        </div>
      </section>

      {/* Early Access */}
      <section className="py-20 px-6" style={{ backgroundColor: 'var(--gray-light)' }}>
        <div className="max-w-4xl mx-auto">
          <Card variant="bordered" className="p-8">
            <div
              className="inline-block px-4 py-2 rounded-full text-sm font-semibold mb-6"
              style={{
                backgroundColor: 'rgba(217, 119, 6, 0.2)',
                color: '#d97706',
                border: '1px solid rgba(217, 119, 6, 0.3)',
              }}
            >
              Early Access Program
            </div>
            <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--navy-primary)' }}>
              Launched November 2024
            </h2>
            <p className="text-lg mb-4" style={{ color: 'var(--gray-dark)' }}>
              CoreReceptionAI is brand new. I'm currently taking on 3 founding clients this month.
            </p>
            <p className="text-lg mb-6" style={{ color: 'var(--gray-dark)' }}>
              What you get as an early client: Priority pricing, direct access to me throughout the build, white-glove implementation, and systems that have already been proven in my own business.
            </p>
            <p className="text-lg font-semibold" style={{ color: 'var(--blue-accent)' }}>
              Next available start date: December 2nd, 2024
            </p>
          </Card>
        </div>
      </section>

      {/* Why Work With Me */}
      <section className="py-20 px-6" style={{ backgroundColor: 'white' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: 'var(--navy-primary)' }}>
            Why Work With Me
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card variant="bordered">
              <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--navy-primary)' }}>
                You Own Everything
              </h3>
              <p style={{ color: 'var(--gray-dark)' }}>
                No vendor lock-in. No recurring fees for things you should own. You get the source code, the systems, and the knowledge to maintain or modify everything yourself.
              </p>
            </Card>
            <Card variant="bordered">
              <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--navy-primary)' }}>
                Built by a Founder
              </h3>
              <p style={{ color: 'var(--gray-dark)' }}>
                I'm not an agency. I'm a business owner who built these systems for myself first. I understand the ROI pressure, the time constraints, and what actually works.
              </p>
            </Card>
            <Card variant="bordered">
              <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--navy-primary)' }}>
                Proven Systems
              </h3>
              <p style={{ color: 'var(--gray-dark)' }}>
                Everything I build for clients is based on systems I've already tested and refined in my own business over two years. No experiments on your dime.
              </p>
            </Card>
            <Card variant="bordered">
              <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--navy-primary)' }}>
                Fast Turnaround
              </h3>
              <p style={{ color: 'var(--gray-dark)' }}>
                Most projects delivered in 1-4 weeks. No long discovery phases or drawn-out timelines. I know what works and can implement it quickly.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6" style={{ backgroundColor: 'var(--navy-primary)', color: 'white' }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Automate Your Operations?</h2>
          <p className="text-xl mb-8" style={{ color: 'var(--gray-light)' }}>
            Book a free 30-minute strategy call. I'll help you identify the highest-impact automation for your business.
          </p>
          <Button href="/contact" size="lg">
            Book Free Strategy Call
          </Button>
        </div>
      </section>
    </div>
  );
}
