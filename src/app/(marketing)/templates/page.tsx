import type { Metadata } from "next";
import Link from "next/link";

import { FadeIn } from "@/components/motion/fade-in";
import { TemplatesResults } from "@/components/templates/templates-results";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { TemplateCategory } from "@/data/templates";
import { TEMPLATE_CATEGORIES } from "@/data/templates";
import { defaultOgImage, siteName } from "@/lib/site-config";
import { getAllTemplates, getTemplatesByCategory } from "@/lib/templates";

const templatesDescription =
  "Search, sort, and filter premium landing templates by industry—SaaS, restaurants, medical clinics, courses, agencies, and real estate. Previews, features, and demos included.";

export const metadata: Metadata = {
  title: "Templates",
  description: templatesDescription,
  alternates: {
    canonical: "/templates",
  },
  openGraph: {
    title: `Templates · ${siteName}`,
    description: templatesDescription,
    url: "/templates",
    siteName,
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: `${siteName} template catalog`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Templates · ${siteName}`,
    description: templatesDescription,
    images: [defaultOgImage],
  },
};

function isTemplateCategory(value: string): value is TemplateCategory {
  return (TEMPLATE_CATEGORIES as readonly string[]).includes(value);
}

interface TemplatesPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function TemplatesPage({ searchParams }: TemplatesPageProps) {
  const params = await searchParams;
  const raw = params.category?.trim() ?? "";
  const categoryValid = !raw || isTemplateCategory(raw);
  const category = raw && isTemplateCategory(raw) ? raw : undefined;
  const noMatch = Boolean(raw) && !categoryValid;

  const list = noMatch
    ? []
    : category
      ? getTemplatesByCategory(category)
      : getAllTemplates();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <FadeIn className="max-w-2xl">
        <Badge
          variant="secondary"
          className="mb-4 border border-border/70 bg-card/50 shadow-sm backdrop-blur-sm"
        >
          Catalog
        </Badge>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
          Templates
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          Filter by industry, search by name or tag, and sort the grid. Each
          entry includes previews, features, and demo links—purchase flow will
          plug in when payments ship.
        </p>
      </FadeIn>

      <div className="mt-10 flex flex-wrap gap-2 sm:mt-12">
        <Button
          variant={category || noMatch ? "outline" : "default"}
          size="sm"
          className={
            category || noMatch
              ? "border-border/80 transition-all hover:border-primary/35"
              : "shadow-md shadow-primary/15"
          }
          asChild
        >
          <Link href="/templates">All</Link>
        </Button>
        {TEMPLATE_CATEGORIES.map((c) => (
          <Button
            key={c}
            variant={category === c ? "default" : "outline"}
            size="sm"
            className={
              category === c
                ? "shadow-md shadow-primary/15"
                : "border-border/80 transition-all hover:border-primary/35"
            }
            asChild
          >
            <Link href={`/templates?category=${encodeURIComponent(c)}`}>
              {c}
            </Link>
          </Button>
        ))}
      </div>

      <TemplatesResults templates={list} noMatch={noMatch} />
    </div>
  );
}
