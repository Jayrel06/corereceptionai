// Self-Hosted Analytics System
// Stores events in localStorage for immediate visibility and privacy
// Automatically cleans up old events to prevent storage overflow

export interface AnalyticsEvent {
  id: string;
  timestamp: string;
  sessionId: string;
  eventType: string;
  properties: Record<string, any>;
  url: string;
  userAgent: string;
}

export interface AnalyticsSummary {
  totalEvents: number;
  uniqueSessions: number;
  conversionRate: number;
  topEventType: string;
  events: AnalyticsEvent[];
}

const STORAGE_KEY = 'crai_analytics_events';
const SESSION_KEY = 'crai_session_id';
const MAX_EVENTS = 10000; // Clean up after this many events
const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes

/**
 * Get or create a session ID
 * Sessions expire after 30 minutes of inactivity
 */
function getSessionId(): string {
  if (typeof window === 'undefined') return 'server';

  const stored = localStorage.getItem(SESSION_KEY);
  const now = Date.now();

  if (stored) {
    try {
      const session = JSON.parse(stored);
      if (now - session.lastActivity < SESSION_TIMEOUT) {
        // Update last activity
        session.lastActivity = now;
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        return session.id;
      }
    } catch (e) {
      // Invalid session, create new one
    }
  }

  // Create new session
  const newSession = {
    id: `session_${now}_${Math.random().toString(36).substr(2, 9)}`,
    lastActivity: now,
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(newSession));
  return newSession.id;
}

/**
 * Get all stored events from localStorage
 */
export function getAllEvents(): AnalyticsEvent[] {
  if (typeof window === 'undefined') return [];

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];

    const events = JSON.parse(stored);
    return Array.isArray(events) ? events : [];
  } catch (error) {
    console.error('Error reading analytics events:', error);
    return [];
  }
}

/**
 * Save events to localStorage
 * Automatically cleans up old events if over MAX_EVENTS
 */
function saveEvents(events: AnalyticsEvent[]): void {
  if (typeof window === 'undefined') return;

  try {
    // If over limit, keep only the most recent events
    let eventsToSave = events;
    if (events.length > MAX_EVENTS) {
      eventsToSave = events
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
        .slice(0, MAX_EVENTS);

      console.log(`[Analytics] Cleaned up ${events.length - MAX_EVENTS} old events`);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(eventsToSave));
  } catch (error) {
    console.error('Error saving analytics events:', error);

    // If storage is full, try to clear some space
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      console.warn('[Analytics] Storage quota exceeded, clearing old events');
      const recentEvents = events.slice(-1000); // Keep only last 1000
      localStorage.setItem(STORAGE_KEY, JSON.stringify(recentEvents));
    }
  }
}

/**
 * Log a custom event
 * @param eventType - Type of event (e.g., 'page_view', 'cta_click')
 * @param properties - Additional event properties
 */
export function logEvent(eventType: string, properties: Record<string, any> = {}): void {
  if (typeof window === 'undefined') return;

  try {
    const events = getAllEvents();

    const newEvent: AnalyticsEvent = {
      id: `evt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      sessionId: getSessionId(),
      eventType,
      properties,
      url: window.location.href,
      userAgent: navigator.userAgent,
    };

    events.push(newEvent);
    saveEvents(events);

    if (process.env.NODE_ENV === 'development') {
      console.log('[Self-Hosted Analytics]', eventType, properties);
    }
  } catch (error) {
    console.error('Error logging event:', error);
  }
}

/**
 * Log a page view event
 * Call this on route changes
 */
export function logPageView(): void {
  if (typeof window === 'undefined') return;

  logEvent('page_view', {
    path: window.location.pathname,
    title: document.title,
    referrer: document.referrer,
  });
}

/**
 * Get analytics summary
 */
export function getAnalyticsSummary(): AnalyticsSummary {
  const events = getAllEvents();

  // Count unique sessions
  const uniqueSessions = new Set(events.map(e => e.sessionId)).size;

  // Calculate conversion rate (calendly opens / total sessions)
  const calendlyOpens = events.filter(e =>
    e.eventType === 'calendly_modal_open' ||
    e.eventType === 'calendly_open'
  ).length;
  const conversionRate = uniqueSessions > 0 ? (calendlyOpens / uniqueSessions) * 100 : 0;

  // Find top event type
  const eventCounts: Record<string, number> = {};
  events.forEach(e => {
    eventCounts[e.eventType] = (eventCounts[e.eventType] || 0) + 1;
  });
  const topEventType = Object.keys(eventCounts).length > 0
    ? Object.entries(eventCounts).sort((a, b) => b[1] - a[1])[0][0]
    : 'none';

  return {
    totalEvents: events.length,
    uniqueSessions,
    conversionRate,
    topEventType,
    events,
  };
}

/**
 * Get events by type
 */
export function getEventsByType(): Record<string, number> {
  const events = getAllEvents();
  const counts: Record<string, number> = {};

  events.forEach(event => {
    counts[event.eventType] = (counts[event.eventType] || 0) + 1;
  });

  return counts;
}

/**
 * Get conversion funnel data
 */
export function getConversionFunnel(): Array<{
  step: string;
  count: number;
  percentage: number;
}> {
  const events = getAllEvents();
  const sessions = new Set(events.map(e => e.sessionId));

  const steps = [
    { name: 'Page View', eventTypes: ['page_view'] },
    { name: 'Calculator Start', eventTypes: ['roi_calculator_start', 'calculator_start'] },
    { name: 'Calculator Complete', eventTypes: ['roi_calculator_complete', 'calculator_complete'] },
    { name: 'Calendly Open', eventTypes: ['calendly_modal_open', 'calendly_open'] },
    { name: 'Booking', eventTypes: ['booking_complete', 'calendly_booking'] },
  ];

  const totalSessions = sessions.size || 1; // Avoid division by zero

  return steps.map(step => {
    const sessionsWithEvent = new Set(
      events
        .filter(e => step.eventTypes.includes(e.eventType))
        .map(e => e.sessionId)
    );

    const count = sessionsWithEvent.size;
    const percentage = (count / totalSessions) * 100;

    return {
      step: step.name,
      count,
      percentage,
    };
  });
}

/**
 * Get top pages by views
 */
export function getTopPages(): Array<{
  path: string;
  views: number;
  conversions: number;
  conversionRate: number;
}> {
  const events = getAllEvents();

  // Count page views by path
  const pageViews: Record<string, number> = {};
  const pageConversions: Record<string, number> = {};

  events.forEach(event => {
    if (event.eventType === 'page_view') {
      const path = event.properties.path || new URL(event.url).pathname;
      pageViews[path] = (pageViews[path] || 0) + 1;
    }

    if (event.eventType === 'calendly_modal_open' || event.eventType === 'calendly_open') {
      const path = new URL(event.url).pathname;
      pageConversions[path] = (pageConversions[path] || 0) + 1;
    }
  });

  return Object.keys(pageViews)
    .map(path => ({
      path,
      views: pageViews[path],
      conversions: pageConversions[path] || 0,
      conversionRate: pageViews[path] > 0
        ? ((pageConversions[path] || 0) / pageViews[path]) * 100
        : 0,
    }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 10);
}

/**
 * Export events as CSV
 */
export function exportToCSV(): string {
  const events = getAllEvents();

  if (events.length === 0) {
    return 'No events to export';
  }

  // CSV header
  const headers = ['ID', 'Timestamp', 'Session ID', 'Event Type', 'URL', 'Properties'];
  const rows = events.map(event => [
    event.id,
    event.timestamp,
    event.sessionId,
    event.eventType,
    event.url,
    JSON.stringify(event.properties),
  ]);

  const csv = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
  ].join('\n');

  return csv;
}

/**
 * Export events as JSON
 */
export function exportToJSON(): string {
  const events = getAllEvents();
  return JSON.stringify(events, null, 2);
}

/**
 * Clear all analytics data
 */
export function clearAllData(): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(SESSION_KEY);
    console.log('[Analytics] All data cleared');
  } catch (error) {
    console.error('Error clearing analytics data:', error);
  }
}

/**
 * Get storage usage percentage
 */
export function getStorageUsage(): number {
  if (typeof window === 'undefined') return 0;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return 0;

    const used = new Blob([stored]).size;
    const total = 5 * 1024 * 1024; // 5MB typical localStorage limit
    return (used / total) * 100;
  } catch (error) {
    console.error('Error calculating storage usage:', error);
    return 0;
  }
}
