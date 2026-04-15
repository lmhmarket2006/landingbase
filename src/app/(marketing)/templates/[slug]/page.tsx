import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight, ExternalLink } from "lucide-react";

import { TemplateDetailActions } from "@/components/templates/template-detail-actions";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { siteName } from "@/lib/site-config";
import { getAllSlugs, getTemplateBySlug } from "@/lib/templates";

interface TemplateDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: TemplateDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template) {
    return { title: "Template not found" };
  }
  const path = `/templates/${slug}`;
  return {
    title: template.title,
    description: template.shortDescription,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: `${template.title} · ${siteName}`,
      description: template.shortDescription,
      url: path,
      siteName,
      type: "website",
      images: [
        {
          url: template.previewImage,
          width: 1200,
          height: 630,
          alt: `${template.title} preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${template.title} · ${siteName}`,
      description: template.shortDescription,
      images: [template.previewImage],
    },
  };
}

export default async function TemplateDetailPage({
  params,
}: TemplateDetailPageProps) {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <nav
        className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground"
        aria-label="Breadcrumb"
      >
        <Link
          href="/"
          className="rounded-md transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Home
        </Link>
        <ChevronRight className="size-3.5 shrink-0 opacity-60" aria-hidden />
        <Link
          href="/templates"
          className="rounded-md transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Templates
        </Link>
        <ChevronRight className="size-3.5 opacity-60" aria-hidden />
        <span className="max-w-[12rem] truncate text-foreground sm:max-w-none">
          {template.title}
        </span>
      </nav>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <Badge
          variant="secondary"
          className="border border-border/60 bg-card/60 backdrop-blur-sm"
        >
          {template.category}
        </Badge>
        {template.isFeatured ? (
          <Badge className="shadow-sm">Featured</Badge>
        ) : null}
      </div>

      <div className="mt-5 lg:grid lg:grid-cols-12 lg:gap-10 lg:gap-y-0">
        <div className="lg:col-span-7">
          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl lg:leading-[1.1]">
            {template.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {template.shortDescription}
          </p>
        </div>

        <div className="mt-8 lg:col-span-5 lg:mt-0">
          <div className="lg:sticky lg:top-24">
            <div className="rounded-2xl border border-border/70 bg-card/70 p-6 shadow-[0_16px_48px_-20px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-7">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border/50 pb-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Price
                  </p>
                  <p className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
                    ${template.price}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    USD · one-time license (preview)
                  </p>
                </div>
              </div>
              <TemplateDetailActions
                demoUrl={template.demoUrl}
                stripeNote
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-muted/30 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.4)] ring-1 ring-white/5">
            <div className="relative aspect-[16/10]">
              <Image
                src={template.previewImage}
                alt={`${template.title} main preview`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
                priority
              />
            </div>
          </div>
          {template.gallery.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {template.gallery.map((src) => (
                <div
                  key={src}
                  className="group relative aspect-video overflow-hidden rounded-xl border border-border/60 bg-muted shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-md"
                >
                  <Image
                    src={src}
                    alt={`${template.title} gallery`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 50vw, 200px"
                  />
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="lg:col-span-5">
          <section>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-primary">
              Overview
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base sm:leading-relaxed whitespace-pre-line">
              {template.fullDescription}
            </p>
          </section>

          <Separator className="my-10" />

          <section>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-primary">
              Features
            </h2>
            <ul className="mt-5 space-y-3.5">
              {template.features.map((f) => (
                <li key={f} className="flex gap-3 text-sm sm:text-base">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
                    <Check className="size-3.5" aria-hidden />
                  </span>
                  <span className="leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
          </section>

          <Separator className="my-10" />

          <section>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-primary">
              Tags
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {template.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-border/50 bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-border hover:text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>

          <div className="mt-10 rounded-xl border border-dashed border-border/70 bg-muted/10 p-5 sm:p-6">
            <p className="text-sm font-medium">Explore the live preview</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Opens in a new tab—ideal for checking motion and breakpoints.
            </p>
            <a
              href={template.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-md text-sm font-medium text-primary outline-none transition-colors hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-label={`Open live demo for ${template.title} (opens in a new tab)`}
            >
              Open demo
              <ExternalLink className="size-4 shrink-0" aria-hidden />
            </a>
          </div>

          <Link
            href="/templates"
            className="mt-10 inline-flex items-center gap-1 rounded-md text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span aria-hidden>←</span> Back to all templates
          </Link>
        </div>
      </div>
    </div>
  );
}
