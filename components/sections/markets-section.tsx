import { MapPin, Search } from 'lucide-react';

type ServiceKey = 'home' | 'seo' | 'website' | 'ads';

const intro: Record<ServiceKey, { eyebrow: string; title: string; body: string }> = {
  home: {
    eyebrow: 'Where we work',
    title: 'Coaching institute marketing in Hyderabad, Chennai and across India',
    body: 'We work remotely with institutes anywhere in India, with a focus on Hyderabad and Chennai — two cities where students search by course, exam and locality, and where a few streets can decide which institute gets the enquiry.',
  },
  seo: {
    eyebrow: 'Local search, city by city',
    title: 'SEO for coaching institutes in Hyderabad and Chennai',
    body: 'Students rarely search "best coaching". They search the exam, the course and the area. Local SEO means a page for each course and branch that answers those exact searches — and a Google Business Profile that backs it up.',
  },
  website: {
    eyebrow: 'Built for how each city searches',
    title: 'Coaching institute websites for Hyderabad and Chennai',
    body: 'A website for a multi-branch institute in Hyderabad needs different pages from a single-centre institute in Chennai. We plan course, branch and exam pages around the searches students and parents actually make in your city.',
  },
  ads: {
    eyebrow: 'Campaigns timed to each exam calendar',
    title: 'Google & Meta Ads for coaching institutes in Hyderabad and Chennai',
    body: 'Admission seasons differ by exam and state. We target by locality and time campaigns to the exam calendar, so budget goes into the weeks when students in your area are actually deciding.',
  },
};

const cities = [
  {
    name: 'Hyderabad',
    clusters: 'Ameerpet (software training), Dilsukhnagar and Ashok Nagar (competitive and government exams), Kukatpally / KPHB, Madhapur and Gachibowli (professional upskilling), Secunderabad',
    exams: 'NEET, JEE, TG EAPCET (formerly EAMCET), UPSC and TGPSC Group exams, bank and SSC, CA, IELTS, Java / Python / full stack training',
    searches: ['neet coaching in kukatpally', 'software training institutes in ameerpet', 'group 2 coaching in dilsukhnagar'],
  },
  {
    name: 'Chennai',
    clusters: 'Anna Nagar, T. Nagar, Velachery, Adyar, Tambaram, and the OMR IT corridor',
    exams: 'NEET, JEE, TNEA counselling, UPSC and TNPSC Group exams, bank and SSC, CA, IELTS, software and data training',
    searches: ['neet coaching in anna nagar', 'tnpsc coaching centre in t nagar', 'java training in velachery'],
  },
];

/** Genuine local context for service pages: cities, coaching clusters, exams and real search patterns. */
export function MarketsSection({ service }: { service: ServiceKey }) {
  const c = intro[service];
  return (
    <section aria-labelledby={`markets-${service}`} className="border-t border-black/10 bg-[#f3f0e8] px-4 py-20 text-[#10110f] lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-black/50">{c.eyebrow}</p>
            <h2 id={`markets-${service}`} className="mt-5 text-4xl font-semibold leading-[1.02] tracking-[-.04em] sm:text-5xl">
              {c.title}
            </h2>
            <p className="mt-6 max-w-lg leading-7 text-black/60">{c.body}</p>
            <p className="mt-6 max-w-lg text-sm leading-6 text-black/50">
              Outside these two cities? We work remotely with institutes anywhere in India, using the same process.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {cities.map((city) => (
              <article key={city.name} className="rounded-2xl border border-black/10 bg-white/70 p-6">
                <h3 className="flex items-center gap-2 text-xl font-semibold">
                  <MapPin size={18} className="text-[#5f7a00]" aria-hidden="true" />
                  {city.name}
                </h3>
                <dl className="mt-5 space-y-4 text-sm leading-6">
                  <div>
                    <dt className="font-semibold">Coaching clusters</dt>
                    <dd className="text-black/60">{city.clusters}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">Exams &amp; courses</dt>
                    <dd className="text-black/60">{city.exams}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">What students actually type</dt>
                    <dd>
                      <ul className="mt-2 space-y-1.5">
                        {city.searches.map((s) => (
                          <li key={s} className="flex items-center gap-2 rounded-lg bg-black/[.04] px-3 py-1.5 text-black/70">
                            <Search size={13} aria-hidden="true" className="shrink-0" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
