'use client';

import { useEffect } from 'react';
import { recordFirstTouch, trackEvent } from '@/lib/analytics';

/** Records first-touch attribution and tracks every mailto:, tel: and WhatsApp click site-wide. */
export function ContactClickTracker() {
  useEffect(() => {
    recordFirstTouch();
    function onClick(e: MouseEvent) {
      const link = (e.target as HTMLElement | null)?.closest('a');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      const page = window.location.pathname;
      if (href.startsWith('mailto:')) trackEvent('contact_email_click', { page });
      else if (href.startsWith('tel:')) trackEvent('cta_click', { label: 'call', page });
      else if (href.includes('wa.me') || href.includes('whatsapp.com')) trackEvent('cta_click', { label: 'whatsapp', page });
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return null;
}
