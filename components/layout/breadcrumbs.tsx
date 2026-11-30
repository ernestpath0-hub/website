import Link from 'next/link';
import { SITE_URL, safeJson } from '@/lib/site';

export interface Crumb {
  name: string;
  href: string;
}

/**
 * Visible breadcrumb trail + matching BreadcrumbList schema.
 * Pass the trail without "Home"; it is added automatically. The last item is the current page.
 */
export function Breadcrumbs({
  items,
  tone = 'light',
  className = '',
  schema = true,
}: {
  items: Crumb[];
  tone?: 'light' | 'dark';
  className?: string;
  schema?: boolean;
}) {
  const trail = [{ name: 'Home', href: '/' }, ...items];
  const json = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.href === '/' ? '/' : c.href}`,
    })),
  };
  const muted = tone === 'dark' ? 'text-white/55 hover:text-[#c9ff3d]' : 'text-muted hover:text-noir';
  const current = tone === 'dark' ? 'text-white/85' : 'text-noir';

  return (
    <>
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(json) }} />}
      <nav aria-label="Breadcrumb" className={`text-sm ${className}`}>
        <ol className="flex flex-wrap items-center gap-2">
          {trail.map((c, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className={current}>{c.name}</span>
                ) : (
                  <>
                    <Link href={c.href} className={`transition ${muted}`}>{c.name}</Link>
                    <span aria-hidden="true" className={tone === 'dark' ? 'text-white/30' : 'text-noir/30'}>/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
