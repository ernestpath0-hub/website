import type { Metadata } from "next";
import { Fraunces, Sora } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CONTACT_EMAIL, ORG_ID, SITE_NAME, SITE_URL, safeJson } from "@/lib/site";
import { ContactClickTracker } from "@/components/layout/contact-click-tracker";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

// Set NEXT_PUBLIC_GTM_ID (e.g. GTM-XXXXXXX) in Vercel → Settings → Environment Variables.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

export const metadata: Metadata = {
  title: {
    default: "ErnestPath — Websites & SEO That Fill Batches for Coaching Institutes",
    template: "%s | ErnestPath",
  },
  description:
    "Website development, SEO, and admission-season ad campaigns built specifically for coaching institutes — plus a career-ready MERN stack academy.",
  metadataBase: new URL(SITE_URL),
  // No `url` here on purpose: every page sets its own openGraph via pageMetadata().
  openGraph: {
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

// Single source of truth for the organisation entity; other pages reference it by @id.
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/opengraph-image`,
  email: CONTACT_EMAIL,
  description:
    "ErnestPath is an enrollment growth agency for coaching and training institutes in India: admission-focused website development, SEO and Google/Meta Ads, plus ErnestPath Academy for MERN stack and freelance digital marketing.",
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "City", name: "Hyderabad" },
    { "@type": "City", name: "Chennai" },
  ],
  knowsAbout: [
    "Coaching institute marketing",
    "SEO for coaching institutes",
    "Local SEO for coaching institutes",
    "Coaching institute website development",
    "Google Ads for coaching institutes",
    "Meta Ads for coaching institutes",
    "Admission lead generation",
    "MERN stack training",
  ],
  // Keep only profiles that exist; remove any that don't.
  sameAs: [
    "https://instagram.com/ernestpath",
    "https://linkedin.com/company/ernestpath",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-IN"
      className={`${fraunces.variable} ${sora.variable} h-full scroll-smooth`}
    >
      {GTM_ID ? <GoogleTagManager gtmId={GTM_ID} /> : null}
      <body className="flex min-h-full flex-col bg-paper font-sans text-noir antialiased selection:bg-lime selection:text-noir">
        <Navbar />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
        <ContactClickTracker />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJson(organizationSchema) }}
        />
      </body>
    </html>
  );
}
