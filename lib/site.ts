import type { Metadata } from 'next';

/** Canonical host. Google already indexes www (Search Console, Nov 2026), so www is the single source of truth. */
export const SITE_URL = 'https://www.ernestpath.com';
export const SITE_NAME = 'ErnestPath';
export const CONTACT_EMAIL = 'ernestpath0@gmail.com';
export const ORG_ID = `${SITE_URL}/#organization`;

export function absoluteUrl(path = '/') {
  if (path.startsWith('http')) return path;
  return `${SITE_URL}${path === '/' ? '/' : path}`;
}

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  /** Set when the title already contains the brand, so the root template is not applied twice. */
  absoluteTitle?: boolean;
  type?: 'website' | 'article';
  noindex?: boolean;
}

/**
 * Per-page metadata with its own canonical and openGraph block.
 * Next.js merges metadata shallowly, so a page without its own openGraph
 * would inherit the root layout's (wrong URL/title). Always use this helper.
 */
export function pageMetadata({ title, description, path, absoluteTitle, type = 'website', noindex }: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type,
      // Pages that set openGraph replace the root's, so the share image must be repeated here.
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'ErnestPath — coaching institute marketing' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export function safeJson(value: object) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

/**
 * Promises shown next to every form. Edit these to match what you can reliably do —
 * trust comes from keeping them, not from making them bigger.
 */
export const RESPONSE_PROMISE = 'within one working day';
export const REVIEW_CALL = 'a free 20-minute review call';

export const SERVICES = [
  { id: 'website', label: 'Website development', short: 'Website', href: '/services/website-development' },
  { id: 'seo', label: 'SEO & AI visibility', short: 'SEO', href: '/services/seo' },
  { id: 'ads', label: 'Google & Meta Ads', short: 'Ads', href: '/services/ads' },
  { id: 'not-sure', label: 'Not sure yet — advise me', short: 'Not sure', href: '/contact' },
] as const;

export type ServiceId = (typeof SERVICES)[number]['id'];

/**
 * Author shown on insights (and in their Article schema).
 * Fill in your real name, title and LinkedIn to turn every article into a named-expert article (E-E-A-T).
 * While `name` is empty, articles stay attributed to ErnestPath the organisation.
 */
export const FOUNDER = {
  name: '',
  jobTitle: 'Founder, ErnestPath',
  linkedin: '',
};

export const ARTICLE_AUTHOR = FOUNDER.name
  ? { name: FOUNDER.name, type: 'Person' as const, url: FOUNDER.linkedin || `${SITE_URL}/contact` }
  : { name: SITE_NAME, type: 'Organization' as const, url: SITE_URL };
