import type { Metadata } from "next";
import { ORG_ID, SITE_URL, pageMetadata, safeJson } from "@/lib/site";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ServicesOverview } from "@/components/sections/services-overview";

export const metadata: Metadata = pageMetadata({
  title: "Marketing Services for Coaching Institutes",
  description:
    "Website development, SEO and Google & Meta Ads for coaching institutes in Hyderabad, Chennai and across India — planned as one admissions system.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJson({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "ErnestPath services for coaching institutes",
            itemListElement: [
              ["Website Development for Coaching Institutes", "/services/website-development"],
              ["SEO Services for Coaching Institutes", "/services/seo"],
              ["Google & Meta Ads for Coaching Institutes", "/services/ads"],
            ].map(([name, path], i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: { "@type": "Service", name, url: `${SITE_URL}${path}`, provider: { "@id": ORG_ID } },
            })),
          }),
        }}
      />
      <section className="px-6 pb-12 pt-40">
        <div className="mx-auto max-w-4xl">
          <Breadcrumbs items={[{ name: "Services", href: "/services" }]} className="mb-8" />
          <h1 className="font-serif text-4xl text-noir sm:text-5xl">
            Marketing services for coaching institutes
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            Admission-focused website development, SEO and Google &amp; Meta Ads for coaching and training
            institutes in Hyderabad, Chennai and across India — planned as one enrollment growth system.
          </p>
        </div>
      </section>
      <ServicesOverview />
    </>
  );
}