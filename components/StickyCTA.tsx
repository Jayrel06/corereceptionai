'use client';

import { useEffect, useState } from 'react';
import { Calendar } from 'lucide-react';

interface StickyCTAProps {
  onBookCall: () => void;
}

export default function StickyCTA({ onBookCall }: StickyCTAProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky bar after scrolling 1000px
      if (window.scrollY > 1000) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 bg-orange-500 text-white transition-transform duration-300 shadow-lg ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="max-w-container mx-auto px-6 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
          <span className="text-base sm:text-lg font-semibold text-center sm:text-left">
            ⚡ Limited: 3 spots left for November
          </span>
          <button
            onClick={onBookCall}
            className="flex items-center gap-2 bg-white text-orange-500 px-6 py-3 rounded-lg font-bold hover:bg-slate-100 transition-all shadow-md whitespace-nowrap"
            aria-label="Book Your Free AI Audit"
          >
            <Calendar className="w-5 h-5" />
            <span>Book Your Free AI Audit</span>
          </button>
        </div>
      </div>
    </div>
  );
}
