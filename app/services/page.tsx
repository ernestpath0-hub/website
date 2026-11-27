import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { ServicesOverview } from "@/components/sections/services-overview";

export const metadata: Metadata = pageMetadata({
  title: "Services — Website, SEO & Ads for Coaching Institutes",
  description:
    "Website development, SEO & AI visibility, and Google & Meta Ads — three specialist services for coaching and training institutes, connected through one enrollment growth strategy.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="px-6 pb-12 pt-40">
        <div className="mx-auto max-w-4xl">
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