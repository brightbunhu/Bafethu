import { servicePages } from '../data/servicePages.js';

// Conversion events used across the site. Keep names stable so they can be
// mapped one-to-one in Google Analytics 4, Google Tag Manager or a CRM later.
export const CONVERSION_EVENTS = {
  whatsappClick: 'whatsapp_click',
  phoneClick: 'phone_click',
  emailClick: 'email_click',
  directionsClick: 'directions_click',
  quoteSubmit: 'quote_submit',
  bookingRequest: 'booking_request'
};

const CONSENT_COOKIE = 'bafethu_cookie_consent';
const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
const GA_SCRIPT_ID = 'bafethu-ga4';
let analyticsInitialised = false;

function consentGranted() {
  if (typeof document === 'undefined') {
    return false;
  }
  return document.cookie
    .split(';')
    .map((part) => part.trim())
    .includes(`${CONSENT_COOKIE}=accepted`);
}

function loadGtag() {
  if (
    typeof document === 'undefined' ||
    !GA_MEASUREMENT_ID ||
    analyticsInitialised ||
    document.getElementById(GA_SCRIPT_ID)
  ) {
    return;
  }
  analyticsInitialised = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied'
  });
  window.gtag('consent', 'update', { analytics_storage: 'granted' });
  window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: true });

  const script = document.createElement('script');
  script.id = GA_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
    GA_MEASUREMENT_ID
  )}`;
  document.head.appendChild(script);
}

/**
 * Loads GA4 only if a measurement ID is configured AND the visitor accepted
 * cookies. Safe to call on every page load; it is a no-op otherwise.
 */
export function initAnalytics() {
  if (typeof window === 'undefined') {
    return;
  }
  if (consentGranted()) {
    loadGtag();
    return;
  }
  window.addEventListener('bafethu:consent', (event) => {
    if (event.detail === 'accepted') {
      loadGtag();
    }
  });
}


function serviceFromPath(pathname) {
  const page = servicePages.find((item) => item.path === pathname);
  if (page) {
    return page.serviceTitle;
  }
  if (pathname === '/services') {
    return 'Services index';
  }
  if (pathname === '/contact') {
    return 'Contact enquiry';
  }
  return 'General event hire';
}

function resolveService(element) {
  const scope = element?.closest?.('[data-service]');
  if (scope?.dataset?.service) {
    return scope.dataset.service;
  }
  if (typeof window === 'undefined') {
    return 'General event hire';
  }
  return serviceFromPath(window.location.pathname);
}

/**
 * Records a first-party conversion event in the dataLayer and, when the visitor
 * has accepted cookies and a GA4 gtag is present, forwards it to analytics.
 * A `bafethu:conversion` DOM event is also dispatched for custom integrations.
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') {
    return null;
  }

  const payload = {
    event: eventName,
    service: resolveService(null),
    page_path: window.location.pathname,
    ...params
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  if (typeof window.gtag === 'function' && consentGranted()) {
    window.gtag('event', eventName, params);
  }

  try {
    window.dispatchEvent(
      new CustomEvent('bafethu:conversion', { detail: payload })
    );
  } catch {
    // CustomEvent is unavailable in very old browsers; tracking still queues.
  }

  return payload;
}

/**
 * One delegated listener keeps WhatsApp, phone, email and map clicks tracked
 * everywhere without touching every CTA component.
 */
export function initConversionTracking() {
  if (typeof document === 'undefined') {
    return () => {};
  }

  const handleClick = (event) => {
    const target = event.target;
    const anchor =
      target instanceof Element ? target.closest('a[href]') : null;
    if (!anchor) {
      return;
    }

    const href = anchor.getAttribute('href') || '';
    const service = resolveService(anchor);

    if (href.includes('wa.me') || href.includes('whatsapp.com')) {
      trackEvent(CONVERSION_EVENTS.whatsappClick, { service });
      return;
    }

    if (href.startsWith('tel:')) {
      trackEvent(CONVERSION_EVENTS.phoneClick, { service, phone: href.slice(4) });
      return;
    }

    if (href.startsWith('mailto:')) {
      trackEvent(CONVERSION_EVENTS.emailClick, { service });
      return;
    }

    if (href.includes('google.com/maps')) {
      trackEvent(CONVERSION_EVENTS.directionsClick, { service });
    }
  };

  document.addEventListener('click', handleClick, true);
  return () => document.removeEventListener('click', handleClick, true);
}
