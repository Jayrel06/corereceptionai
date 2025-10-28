'use client';

import { Truck, Wrench, Home, Hammer, Scale } from 'lucide-react';

export default function Industries() {
  const industries = [
    {
      icon: Truck,
      name: 'Moving Companies',
      painPoint: '60% of peak season calls missed',
      solution: 'Handle unlimited simultaneous calls during busy season',
      avgValue: '$1,200 per missed move'
    },
    {
      icon: Wrench,
      name: 'HVAC',
      painPoint: 'Emergency calls after hours',
      solution: '24/7 AI captures every $2,500 emergency job',
      avgValue: '$15K/month recovered'
    },
    {
      icon: Home,
      name: 'Roofing',
      painPoint: 'Storm season surge overwhelm',
      solution: 'Scale instantly during weather events',
      avgValue: '$340K recovered annually'
    },
    {
      icon: Hammer,
      name: 'Plumbing',
      painPoint: 'Route optimization chaos',
      solution: 'AI dispatches efficiently, saves 2 hours/day',
      avgValue: '30% more jobs completed'
    },
    {
      icon: Scale,
      name: 'Legal',
      painPoint: 'Intake bottlenecks',
      solution: 'Qualify leads, book consultations automatically',
      avgValue: '3x consultation bookings'
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-container mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-navy-900 text-center mb-16">
          Built for Your Industry
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-all border border-slate-200"
              >
                <Icon className="w-12 h-12 text-teal-500 mx-auto mb-4" />
                <h3 className="font-bold text-navy-900 mb-3">{industry.name}</h3>
                <p className="text-sm text-red-600 font-medium mb-2">{industry.painPoint}</p>
                <p className="text-sm text-slate-600 mb-3">{industry.solution}</p>
                <div className="pt-3 border-t border-slate-200">
                  <p className="text-sm font-bold text-teal-600">{industry.avgValue}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
