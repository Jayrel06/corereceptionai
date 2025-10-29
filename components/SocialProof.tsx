export default function SocialProof() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-3xl mx-auto px-6 text-center">
        {/* Headline */}
        <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6">
          Trusted By Service Businesses in the Tri-State Area
        </h2>

        <p className="text-lg text-slate-600 mb-10">
          Currently serving 6 businesses across HVAC, roofing, and professional services.
        </p>

        {/* Recent Results */}
        <div className="text-left max-w-2xl mx-auto bg-white rounded-xl p-8 shadow-md border border-slate-200">
          <h3 className="text-xl font-bold text-navy mb-4">Recent Results:</h3>
          <ul className="space-y-3 text-slate-700">
            <li className="flex items-start">
              <span className="text-teal font-bold mr-2">-</span>
              <span><strong>Bergen County HVAC company:</strong> 41% to 73% call capture rate in 3 weeks</span>
            </li>
            <li className="flex items-start">
              <span className="text-teal font-bold mr-2">-</span>
              <span><strong>Manhattan law firm:</strong> 15 hours/week saved on intake scheduling</span>
            </li>
            <li className="flex items-start">
              <span className="text-teal font-bold mr-2">-</span>
              <span><strong>Brooklyn roofing contractor:</strong> 2.3x increase in quote requests from website</span>
            </li>
          </ul>
        </div>

        <p className="text-sm text-slate-600 mt-8">
          All systems built, deployed, and monitored by founder Jason personally.
        </p>
      </div>
    </section>
  );
}
