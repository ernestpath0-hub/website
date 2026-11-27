/**
 * Conversion events pushed to Google Tag Manager's dataLayer.
 * In GTM, create a GA4 Event tag per event name (or one tag using {{Event}}),
 * and mark generate_lead, contact_email_click and academy_enrol_submit as key events in GA4.
 * Safe to call when GTM is not installed: events are queued and ignored.
 */
export type AnalyticsEvent =
  | 'admission_score_start'
  | 'admission_score_complete'
  | 'admission_score_error'
  | 'generate_lead'
  | 'contact_email_click'
  | 'academy_enrol_submit'
  | 'lesson_complete'
  | 'cta_click';

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

export function trackEvent(event: AnalyticsEvent, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}

const FIRST_TOUCH_KEY = 'ep_first_touch';

/** Stores the first page (with UTM query) and referrer of the visit, once per browser session. */
export function recordFirstTouch() {
  try {
    if (sessionStorage.getItem(FIRST_TOUCH_KEY)) return;
    sessionStorage.setItem(
      FIRST_TOUCH_KEY,
      JSON.stringify({
        landingPage: window.location.pathname + window.location.search,
        referrer: document.referrer || 'direct',
      }),
    );
  } catch {
    // Storage can be unavailable (privacy mode); attribution is best-effort.
  }
}

export function getFirstTouch(): { landingPage?: string; referrer?: string } {
  try {
    return JSON.parse(sessionStorage.getItem(FIRST_TOUCH_KEY) || '{}');
  } catch {
    return {};
  }
}
