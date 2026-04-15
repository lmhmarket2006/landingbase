import type { Metadata } from "next";

import { ContactForm } from "@/components/contact/contact-form";
import { FadeIn } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { defaultOgImage, siteName } from "@/lib/site-config";

const contactDescription =
  "Contact LandingBase about template licensing, custom work, or partnerships. We’ll connect this form to email or a CRM in a future release.";

export const metadata: Metadata = {
  title: "Contact",
  description: contactDescription,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact · ${siteName}`,
    description: contactDescription,
    url: "/contact",
    siteName,
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: `Contact ${siteName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact · ${siteName}`,
    description: contactDescription,
    images: [defaultOgImage],
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start lg:gap-16">
        <FadeIn className="max-w-lg">
          <Badge
            variant="secondary"
            className="mb-4 border border-border/70 bg-card/50 shadow-sm backdrop-blur-sm"
          >
            Contact
          </Badge>
          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Let&apos;s talk
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Questions about templates, licensing, or custom work? Send a note—we
            will connect this form to email or a CRM when the stack grows.
          </p>
        </FadeIn>
        <FadeIn delay={0.08} y={20}>
          <ContactForm />
        </FadeIn>
      </div>
    </div>
  );
}
