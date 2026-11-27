import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

const links = [
  { href: '/tools/admission-score', label: 'Get your free Admission Score', note: 'Scan your institute website in under a minute' },
  { href: '/services/seo', label: 'SEO for coaching institutes', note: 'Rank for course, exam and location searches' },
  { href: '/services/website-development', label: 'Coaching institute websites', note: 'Admission-focused sites that convert' },
  { href: '/services/ads', label: 'Google & Meta Ads', note: 'Admission-season campaigns' },
  { href: '/academy', label: 'ErnestPath Academy', note: 'MERN stack and freelance digital marketing' },
  { href: '/insights', label: 'Insights', note: 'Guides for institute owners' },
];

export default function NotFound() {
  return (
    <section className="px-6 pb-28 pt-40">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[.2em] text-muted">404</p>
        <h1 className="mt-3 font-serif text-4xl text-noir">This page doesn&apos;t exist</h1>
        <p className="mt-4 max-w-xl text-muted">
          The link may be old or mistyped. These are the pages most people are looking for:
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="block rounded-2xl border border-noir/10 bg-white/60 p-5 transition hover:border-noir/30">
                <span className="block font-semibold text-noir">{l.label}</span>
                <span className="mt-1 block text-sm text-muted">{l.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
