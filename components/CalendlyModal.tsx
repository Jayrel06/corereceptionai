'use client';

import { X, Calendar } from 'lucide-react';

interface CalendlyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CalendlyModal({ isOpen, onClose }: CalendlyModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <Calendar className="w-6 h-6 text-teal" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-navy">Book Your Strategy Call</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 transition-colors rounded-lg hover:bg-slate-100"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-8">
          {/* Calendly Placeholder */}
          <div className="bg-slate-50 rounded-lg p-12 min-h-[500px] flex items-center justify-center border-2 border-dashed border-slate-300">
            <div className="text-center space-y-4 max-w-md">
              <Calendar className="w-20 h-20 text-teal mx-auto" aria-hidden="true" />
              <h3 className="text-xl font-bold text-navy">Calendly Widget Goes Here</h3>
              <p className="text-slate-600">
                To activate the calendar, add your Calendly embed code in this component.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-left">
                <p className="text-sm font-semibold text-blue-900 mb-2">Setup Instructions:</p>
                <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
                  <li>Sign up for Calendly (free account works)</li>
                  <li>Create a 30-minute event type</li>
                  <li>Copy your Calendly embed code</li>
                  <li>Replace this placeholder in CalendlyModal.tsx</li>
                </ol>
              </div>
              <p className="text-xs text-slate-500 mt-4">
                For now, you can direct users to email: jason@corereceptionai.com
              </p>
              <a
                href="mailto:jason@corereceptionai.com"
                className="inline-block px-6 py-3 bg-teal-bright text-white rounded-lg font-semibold hover:bg-teal-dark transition-all mt-4"
              >
                Email Instead
              </a>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-6 space-y-2 text-center">
            <p className="text-sm text-slate-600">✓ No sales pitch • ✓ 30-minute session • ✓ Free consultation</p>
            <p className="text-sm text-amber-600 font-semibold">⚡ Taking 3 new clients this month</p>
          </div>
        </div>
      </div>
    </div>
  );
}
