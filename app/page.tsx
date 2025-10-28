'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import SocialProof from '@/components/SocialProof';
import Problem from '@/components/Problem';
import Solution from '@/components/Solution';
import Services from '@/components/Services';
import Industries from '@/components/Industries';
import ROICalculator from '@/components/ROICalculator';
import BeforeAfter from '@/components/BeforeAfter';
import Founder from '@/components/Founder';
import FAQ from '@/components/FAQ';
import TechnicalCredibility from '@/components/TechnicalCredibility';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import CalendlyModal from '@/components/CalendlyModal';
import StickyCTA from '@/components/StickyCTA';

export default function Home() {
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);

  const handleBookCall = () => {
    setIsCalendlyOpen(true);
    // Track event
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'booking_attempt', {
        event_category: 'engagement',
        event_label: 'calendar_modal_opened',
      });
    }
  };

  const handleCalculate = () => {
    const calculatorSection = document.getElementById('calculator');
    if (calculatorSection) {
      calculatorSection.scrollIntoView({ behavior: 'smooth' });
      // Track event
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'calculator_start', {
          event_category: 'engagement',
          event_label: 'scroll_to_calculator',
        });
      }
    }
  };

  const handleCloseCalendly = () => {
    setIsCalendlyOpen(false);
  };

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <Navigation onBookCall={handleBookCall} />

      {/* Hero Section */}
      <Hero onBookCall={handleBookCall} onCalculate={handleCalculate} />

      {/* Social Proof */}
      <SocialProof />

      {/* Problem Section */}
      <Problem onBookCall={handleBookCall} />

      {/* Solution / How It Works */}
      <Solution />

      {/* Services */}
      <Services onBookCall={handleBookCall} />

      {/* Industries */}
      <Industries />

      {/* ROI Calculator */}
      <ROICalculator onBookCall={handleBookCall} />

      {/* Before/After */}
      <BeforeAfter />

      {/* Founder */}
      <Founder onBookCall={handleBookCall} />

      {/* FAQ */}
      <FAQ />

      {/* Technical Credibility */}
      <TechnicalCredibility />

      {/* Final CTA */}
      <FinalCTA onBookCall={handleBookCall} />

      {/* Footer */}
      <Footer onBookCall={handleBookCall} />

      {/* Calendly Modal */}
      <CalendlyModal isOpen={isCalendlyOpen} onClose={handleCloseCalendly} />

      {/* Sticky CTA Bar */}
      <StickyCTA onBookCall={handleBookCall} />
    </main>
  );
}
