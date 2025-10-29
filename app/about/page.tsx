import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Animated */}
      <section className="relative min-h-[40vh] flex items-center justify-center overflow-hidden" style={{ backgroundColor: '#0f172a' }}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgb(180, 144, 82) 1px, transparent 0)',
            backgroundSize: '32px 32px'
          }} />
        </div>

        {/* Animated gradient orbs */}
        <div className="absolute top-20 left-20 w-96 h-96 rounded-full blur-3xl animate-float" style={{ backgroundColor: 'rgba(212, 175, 55, 0.05)' }} />
        <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full blur-3xl animate-float-delayed" style={{ backgroundColor: 'rgba(212, 175, 55, 0.05)' }} />

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="inline-block mb-4 animate-fade-in">
            <span className="text-sm font-medium tracking-wider uppercase" style={{ color: '#D4AF37' }}>
              AI operations consulting for service businesses
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-fade-in-delay-1">
            Built by a founder who spent 2 years automating his own business,{' '}
            <span style={{ color: '#D4AF37' }}>now helping others do the same.</span>
          </h1>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-20 px-6 pattern-hexgrid" style={{ backgroundColor: 'white' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8" style={{ color: 'var(--navy-primary)' }}>
            Why CoreReceptionAI Exists
          </h2>
          <div className="space-y-6" style={{ color: 'var(--gray-dark)' }}>
            <p className="text-lg">
              I wasn't trying to build an AI consulting company. I was trying to solve a problem: my business was growing, but I couldn't hire fast enough. Every call I missed was money left on the table. Every manual task was time I couldn't spend on high-value work.
            </p>
            <p className="text-lg">
              So I built systems. First, an AI phone system that answered calls 24/7. Then lead scoring to filter out tire-kickers. Then automated scheduling, follow-ups, and invoicing. Over two years, I turned what required a team of 5 into something I could run solo.
            </p>
            <p className="text-lg">
              Other service business owners saw what I'd built and wanted the same systems. That's when I realized I could package these proven solutions as a service.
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
          <Card variant="bordered" className="p-8 border-2 border-[#D4AF37] animate-pulse-glow">
            <div
              className="inline-block px-4 py-2 rounded-full text-sm font-semibold mb-6"
              style={{
                backgroundColor: '#FFF8E7',
                color: '#D4AF37',
                border: '1px solid #D4AF37',
              }}
            >
              Limited Capacity
            </div>
            <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--navy-primary)' }}>
              Limited Capacity
            </h2>
            <p className="text-lg mb-4" style={{ color: 'var(--gray-dark)' }}>
              I work directly with a limited number of clients at a time to ensure each implementation gets the attention it deserves.
            </p>
            <p className="text-lg mb-6" style={{ color: 'var(--gray-dark)' }}>
              What you get: Direct access to me throughout the build, white-glove implementation, and systems that have already been proven in my own business.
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
            <Card variant="bordered" className="hover-lift">
              <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--navy-primary)' }}>
                You Own Everything
              </h3>
              <p style={{ color: 'var(--gray-dark)' }}>
                No vendor lock-in. No recurring fees for things you should own. You get the source code, the systems, and the knowledge to maintain or modify everything yourself.
              </p>
            </Card>
            <Card variant="bordered" className="hover-lift">
              <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--navy-primary)' }}>
                Built by a Founder
              </h3>
              <p style={{ color: 'var(--gray-dark)' }}>
                I'm not an agency. I'm a business owner who built these systems for myself first. I understand the ROI pressure, the time constraints, and what actually works.
              </p>
            </Card>
            <Card variant="bordered" className="hover-lift">
              <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--navy-primary)' }}>
                Proven Systems
              </h3>
              <p style={{ color: 'var(--gray-dark)' }}>
                Everything I build for clients is based on systems I've already tested and refined in my own business over two years. No experiments on your dime.
              </p>
            </Card>
            <Card variant="bordered" className="hover-lift">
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

      {/* CTA - Navy Gradient */}
      <section className="bg-gradient-to-r from-[#0A1628] to-[#1a2942] py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Automate Your Operations?</h2>
          <p className="text-white/80 text-xl mb-8 max-w-2xl mx-auto">
            Book a free 30-minute strategy call. I'll help you identify the highest-impact automation for your business.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-[#0A1628] rounded-lg font-semibold hover:shadow-glow transition-all"
          >
            Book Free Strategy Call →
          </a>
        </div>
      </section>
    </div>
  );
}
