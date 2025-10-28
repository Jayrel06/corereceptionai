// Google Analytics 4 Integration
// Tracks events to GA4 for long-term analysis and funnel tracking

export interface GAEvent {
  action: string;
  category?: string;
  label?: string;
  value?: number;
  [key: string]: any;
}

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
  }
}

/**
 * Initialize Google Analytics 4
 * Call this once in app layout after GA4 script loads
 */
export function initGA(measurementId: string): void {
  if (typeof window === 'undefined') return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer?.push(arguments);
  };

  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    send_page_view: true,
    anonymize_ip: true,
  });
}

/**
 * Track a custom event in GA4
 * @param eventName - Name of the event (e.g., 'calendly_open')
 * @param eventParams - Additional parameters for the event
 */
export function trackEvent(eventName: string, eventParams?: Record<string, any>): void {
  if (typeof window === 'undefined') return;

  try {
    if (window.gtag) {
      window.gtag('event', eventName, {
        ...eventParams,
        timestamp: new Date().toISOString(),
      });

      if (process.env.NODE_ENV === 'development') {
        console.log('[GA4 Event]', eventName, eventParams);
      }
    }
  } catch (error) {
    console.error('Error tracking GA4 event:', error);
  }
}

/**
 * Track a page view in GA4
 * @param url - Page URL
 * @param title - Page title
 */
export function trackPageView(url: string, title?: string): void {
  if (typeof window === 'undefined') return;

  try {
    if (window.gtag) {
      window.gtag('event', 'page_view', {
        page_path: url,
        page_title: title || document.title,
        timestamp: new Date().toISOString(),
      });
    }
  } catch (error) {
    console.error('Error tracking page view:', error);
  }
}

/**
 * Track a conversion event (for GA4 goals)
 * @param conversionName - Name of the conversion (e.g., 'booking_started')
 * @param value - Optional monetary value
 * @param currency - Currency code (default: USD)
 */
export function trackConversion(
  conversionName: string,
  value?: number,
  currency: string = 'USD'
): void {
  if (typeof window === 'undefined') return;

  try {
    if (window.gtag) {
      window.gtag('event', 'conversion', {
        send_to: conversionName,
        value: value,
        currency: currency,
        timestamp: new Date().toISOString(),
      });
    }
  } catch (error) {
    console.error('Error tracking conversion:', error);
  }
}

/**
 * Set user properties in GA4
 * @param properties - User properties to set
 */
export function setUserProperties(properties: Record<string, any>): void {
  if (typeof window === 'undefined') return;

  try {
    if (window.gtag) {
      window.gtag('set', 'user_properties', properties);
    }
  } catch (error) {
    console.error('Error setting user properties:', error);
  }
}
