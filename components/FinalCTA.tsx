'use client';

import { useState } from 'react';
import { MessageSquare, Calendar, ClipboardList, Mail, ArrowRight, ArrowLeft, Check, Lock, Clock, ShieldCheck, X } from 'lucide-react';
import { useForm } from 'react-hook-form';

interface FinalCTAProps {
  onBookCall: () => void;
}

interface FormData {
  businessType: string;
  revenue: string;
  painPoint: string;
  monthlyCalls: string;
  teamSize: string;
  email: string;
  phone: string;
}

export default function FinalCTA({ onBookCall }: FinalCTAProps) {
  const [showModal, setShowModal] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>({
    defaultValues: {
      businessType: '',
      revenue: '',
      painPoint: '',
      monthlyCalls: '',
      teamSize: '',
      email: '',
      phone: '',
    },
  });

  const businessType = watch('businessType');
  const revenue = watch('revenue');

  const painPoints = [
    { value: 'calls', label: 'Missing too many calls' },
    { value: 'website', label: 'Need a better website' },
    { value: 'admin', label: 'Drowning in admin work' },
    { value: 'scale', label: 'Can\'t scale without hiring' },
    { value: 'followup', label: 'Slow follow-up losing leads' },
    { value: 'unsure', label: 'Not sure—need help figuring it out' },
  ];

  const onSubmit = async (data: FormData) => {
    console.log('Form submitted:', data);

    try {
      // Send to API endpoint
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitted(true);

        // Track successful submission
        if (typeof window !== 'undefined' && (window as any).gtag) {
          (window as any).gtag('event', 'form_submit_success', {
            event_category: 'lead_generation',
            event_label: 'multi_step_form',
          });
        }

        // Reset after 3 seconds
        setTimeout(() => {
          setShowModal(false);
          setSubmitted(false);
          setCurrentStep(1);
        }, 3000);
      } else {
        console.error('Form submission failed');
        alert('There was an error submitting your form. Please try again or email jason@corereceptionai.com directly.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error submitting your form. Please try again or email jason@corereceptionai.com directly.');
    }
  };

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const progress = (currentStep / 3) * 100;

  return (
    <section id="book-demo" className="py-24 bg-gradient-to-br from-navy via-navy-light to-teal/20 relative overflow-hidden">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(to right, #06b6d4 1px, transparent 1px),
            linear-gradient(to bottom, #06b6d4 1px, transparent 1px)
          `,
          backgroundSize: '4rem 4rem'
        }}
      ></div>

      <div className="relative max-w-5xl mx-auto px-6">
        {/* Headline */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Ready to Scale Without Hiring?
          </h2>
          <p className="text-lg md:text-xl text-slate-300">
            Three ways to get started—from quick questions to full strategy session.
          </p>
        </div>

        {/* CTA Options */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Option 1: Email */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:border-teal hover:bg-white/15 transition-all">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-teal/20 flex items-center justify-center">
                <MessageSquare className="w-7 h-7 text-teal" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-white">Quick Question?</h3>
              <p className="text-slate-300 text-sm">Email jason@corereceptionai.com</p>
              <p className="text-xs text-slate-400">Usually respond within 24 hours</p>
              <a
                href="mailto:jason@corereceptionai.com"
                className="w-full px-6 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-navy transition-all text-center"
              >
                Send Email
              </a>
            </div>
          </div>

          {/* Option 2: Book Call (Primary) */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border-2 border-teal ring-2 ring-teal/20 hover:bg-white/15 transition-all">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-teal/30 flex items-center justify-center">
                <Calendar className="w-7 h-7 text-teal" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-white">Book Strategy Call</h3>
              <p className="text-slate-300 text-sm">30-min call to map your automation opportunities</p>
              <p className="text-xs text-slate-400">No sales pitch, just honest analysis</p>
              <button
                onClick={onBookCall}
                className="w-full px-6 py-3 bg-teal-bright text-white rounded-lg font-bold hover:bg-teal-dark transition-all shadow-lg text-center"
              >
                Book Now
              </button>
              <p className="text-xs text-amber-400 font-semibold">Limited Availability - Schedule Your Consultation</p>
            </div>
          </div>

          {/* Option 3: Form */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:border-teal hover:bg-white/15 transition-all">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-teal/20 flex items-center justify-center">
                <ClipboardList className="w-7 h-7 text-teal" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-white">Prefer a Form?</h3>
              <p className="text-slate-300 text-sm">Tell us about your business (takes 2 min)</p>
              <p className="text-xs text-slate-400">We'll email you a custom analysis</p>
              <button
                onClick={() => setShowModal(true)}
                className="w-full px-6 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-navy transition-all text-center"
              >
                Start Here
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-Step Form Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {!submitted ? (
              <form onSubmit={handleSubmit(onSubmit)} className="p-8">
                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-navy">Step {currentStep} of 3</span>
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="text-slate-400 hover:text-slate-600 transition-colors"
                      aria-label="Close modal"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-teal transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
                    <Lock className="w-3 h-3" aria-hidden="true" />
                    Takes 2 minutes • Your info stays private
                  </p>
                </div>

                {/* Step 1 */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-navy mb-4">Tell us about your business</h3>

                    <div>
                      <label htmlFor="businessType" className="block text-sm font-semibold text-navy mb-2">
                        Business Type
                      </label>
                      <select
                        id="businessType"
                        {...register('businessType', { required: true })}
                        className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-teal focus:outline-none"
                      >
                        <option value="">Select your industry</option>
                        <option value="hvac">HVAC</option>
                        <option value="roofing">Roofing</option>
                        <option value="plumbing">Plumbing</option>
                        <option value="legal">Legal</option>
                        <option value="contractor">General Contractor</option>
                        <option value="other">Other Service Business</option>
                      </select>
                      {errors.businessType && <p className="text-red-500 text-sm mt-1">This field is required</p>}
                    </div>

                    <div>
                      <label htmlFor="revenue" className="block text-sm font-semibold text-navy mb-2">
                        Monthly Revenue Range
                      </label>
                      <select
                        id="revenue"
                        {...register('revenue', { required: true })}
                        className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-teal focus:outline-none"
                      >
                        <option value="">Select range</option>
                        <option value="<50k">&lt;$50K</option>
                        <option value="50k-100k">$50K-$100K</option>
                        <option value="100k-250k">$100K-$250K</option>
                        <option value="250k-500k">$250K-$500K</option>
                        <option value="500k+">$500K+</option>
                      </select>
                      {errors.revenue && <p className="text-red-500 text-sm mt-1">This field is required</p>}
                    </div>

                    <p className="text-sm text-slate-500">We use this to give you accurate ROI estimates</p>

                    <button
                      type="button"
                      onClick={nextStep}
                      disabled={!businessType || !revenue}
                      className="w-full px-6 py-4 bg-teal-bright text-white rounded-lg font-bold hover:bg-teal-dark transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span>Next</span>
                      <ArrowRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {/* Step 2 */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-navy mb-4">What's your biggest challenge right now?</h3>

                    <div>
                      <label htmlFor="painPoint" className="block text-sm font-semibold text-navy mb-2">
                        Primary Pain Point
                      </label>
                      <select
                        id="painPoint"
                        {...register('painPoint', { required: true })}
                        className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-teal focus:outline-none"
                      >
                        <option value="">Select one</option>
                        {painPoints.map((point) => (
                          <option key={point.value} value={point.value}>
                            {point.label}
                          </option>
                        ))}
                      </select>
                      {errors.painPoint && <p className="text-red-500 text-sm mt-1">This field is required</p>}
                    </div>

                    <div>
                      <label htmlFor="monthlyCalls" className="block text-sm font-semibold text-navy mb-2">
                        Monthly inbound calls (optional)
                      </label>
                      <input
                        id="monthlyCalls"
                        type="number"
                        {...register('monthlyCalls')}
                        placeholder="e.g., 150"
                        className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-teal focus:outline-none"
                      />
                      <button type="button" className="text-xs text-teal mt-1">Skip if unsure</button>
                    </div>

                    <div>
                      <label htmlFor="teamSize" className="block text-sm font-semibold text-navy mb-2">
                        Current team size
                      </label>
                      <input
                        id="teamSize"
                        type="number"
                        {...register('teamSize', { required: true })}
                        placeholder="e.g., 5 people"
                        className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-teal focus:outline-none"
                      />
                      {errors.teamSize && <p className="text-red-500 text-sm mt-1">This field is required</p>}
                    </div>

                    <p className="text-sm text-teal font-medium">67% complete</p>

                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="px-6 py-4 border-2 border-slate-300 text-slate-600 rounded-lg font-semibold hover:bg-slate-100 transition-all flex items-center gap-2"
                      >
                        <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                        <span>Back</span>
                      </button>
                      <button
                        type="button"
                        onClick={nextStep}
                        className="flex-1 px-6 py-4 bg-teal-bright text-white rounded-lg font-bold hover:bg-teal-dark transition-all flex items-center justify-center gap-2"
                      >
                        <span>Almost Done</span>
                        <ArrowRight className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3 */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-navy mb-4">How should we reach you?</h3>

                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-navy mb-2">
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        {...register('email', { required: true })}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-teal focus:outline-none"
                      />
                      {errors.email && <p className="text-red-500 text-sm mt-1">Valid email is required</p>}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-navy mb-2">
                        Phone (optional)
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        {...register('phone')}
                        placeholder="Optional: for faster response"
                        className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-teal focus:outline-none"
                      />
                    </div>

                    <div className="bg-slate-50 border-2 border-slate-200 rounded-lg p-6 space-y-3">
                      <p className="font-semibold text-navy text-sm">Want to skip the wait? Pick a time now:</p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={onBookCall}
                          className="flex-1 px-4 py-2 border-2 border-teal text-teal rounded-lg text-sm font-semibold hover:bg-teal hover:text-white transition-all"
                        >
                          Pick Time
                        </button>
                        <span className="text-xs text-slate-500 flex items-center">or continue below</span>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="px-6 py-4 border-2 border-slate-300 text-slate-600 rounded-lg font-semibold hover:bg-slate-100 transition-all flex items-center gap-2"
                      >
                        <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                        <span>Back</span>
                      </button>
                      <button
                        type="submit"
                        className="flex-1 px-6 py-4 bg-teal-bright text-white rounded-lg font-bold hover:bg-teal-dark transition-all flex items-center justify-center gap-2"
                      >
                        <Check className="w-5 h-5" aria-hidden="true" />
                        <span>Get My Custom Analysis</span>
                      </button>
                    </div>

                    {/* Trust Indicators */}
                    <div className="space-y-2 pt-4 border-t border-slate-200">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Mail className="w-4 h-4 text-teal" aria-hidden="true" />
                        <span>We'll email you a custom ROI analysis</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <ShieldCheck className="w-4 h-4 text-teal" aria-hidden="true" />
                        <span>No spam, no sales calls</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Clock className="w-4 h-4 text-teal" aria-hidden="true" />
                        <span>Usually respond within 24 hours</span>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            ) : (
              <div className="p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-emerald-600" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-navy mb-2">Thanks! We'll be in touch soon.</h3>
                <p className="text-slate-600">Check your email for your custom ROI analysis.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
