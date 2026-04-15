import type { Metadata } from "next";

import { HomePageContent } from "@/components/marketing/home-page-content";
import { defaultOgImage, siteName } from "@/lib/site-config";
import { getAllTemplates, getFeaturedTemplates } from "@/lib/templates";

const homeDescription =
  "Discover curated, production-ready landing page templates for SaaS, hospitality, healthcare, and more. Built for speed, accessibility, and a premium marketplace experience.";

export const metadata: Metadata = {
  title: "Home",
  description: homeDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `Home · ${siteName}`,
    description: homeDescription,
    url: "/",
    siteName,
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: `${siteName} — hero preview`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Home · ${siteName}`,
    description: homeDescription,
    images: [defaultOgImage],
  },
};

export default function HomePage() {
  const featured = getFeaturedTemplates();
  const all = getAllTemplates();

  return (
    <HomePageContent featured={featured} templateCount={all.length} />
  );
}
