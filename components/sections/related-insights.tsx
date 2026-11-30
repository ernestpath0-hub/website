import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getPublishedInsights } from '@/data/insights';

/**
 * Links money pages to the articles that support them (topic cluster).
 * `prefer` lists slugs to show first; remaining published insights fill the rest.
 */
export function RelatedInsights({
  title = 'Related guides for institute owners',
  prefer = [],
  limit = 3,
}: {
  title?: string;
  prefer?: string[];
  limit?: number;
}) {
  const all = getPublishedInsights();
  const ordered = [
    ...prefer.map((s) => all.find((i) => i.slug === s)).filter((i): i is (typeof all)[number] => !!i),
    ...all.filter((i) => !prefer.includes(i.slug)),
  ].slice(0, limit);
  if (ordered.length === 0) return null;

  return (
    <section aria-labelledby="related-insights" className="border-t border-black/10 bg-[#f3f0e8] px-4 py-16 text-[#10110f] lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="related-insights" className="text-3xl font-semibold tracking-[-.03em] sm:text-4xl">{title}</h2>
          <Link href="/insights" className="text-sm font-semibold underline underline-offset-4">All insights</Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {ordered.map((i) => (
            <Link
              key={i.slug}
              href={`/insights/${i.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-black/10 bg-white/70 p-6 transition hover:-translate-y-0.5 hover:border-black/30"
            >
              <span>
                <span className="text-xs font-bold uppercase tracking-[.16em] text-black/45">{i.category} · {i.readTime}</span>
                <span className="mt-3 block text-lg font-semibold leading-snug">{i.title}</span>
                <span className="mt-3 block text-sm leading-6 text-black/60">{i.excerpt}</span>
              </span>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold">
                Read the guide <ArrowUpRight size={15} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
