'use client';

import { useEffect } from 'react';
import { X, Calendar } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { logEvent } from '@/lib/selfHostedAnalytics';

interface CalendlyModalProps {
  isOpen: boolean;
  onClose: () => void;
  source?: string; // Track where the modal was opened from
}

export default function CalendlyModal({ isOpen, onClose, source = 'unknown' }: CalendlyModalProps) {
  useEffect(() => {
    // Load Calendly widget script and track modal open
    if (isOpen) {
      // Track modal open event
      trackEvent('calendly_modal_open', {
        source: source,
        timestamp: new Date().toISOString(),
      });
      logEvent('calendly_modal_open', {
        source: source,
      });

      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      document.body.appendChild(script);

      return () => {
        // Cleanup script on unmount
        if (document.body.contains(script)) {
          document.body.removeChild(script);
        }
      };
    }
  }, [isOpen, source]);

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
          {/* Calendly Inline Widget */}
          <div
            className="calendly-inline-widget"
            data-url="https://calendly.com/jasonriello-corereceptionai/30min"
            style={{ minWidth: '320px', height: '700px' }}
          />

          {/* Trust Indicators */}
          <div className="mt-6 space-y-2 text-center">
            <p className="text-sm text-slate-600">No sales pitch • 30-minute session • Free consultation</p>
            <p className="text-sm text-amber-600 font-semibold">Limited Availability - Schedule Your Consultation</p>
          </div>
        </div>
      </div>
    </div>
  );
}
