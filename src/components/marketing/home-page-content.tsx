"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Layers, ShieldCheck, Sparkles, Zap } from "lucide-react";

import { FadeIn, Stagger, staggerItem } from "@/components/motion/fade-in";
import { TemplateCard } from "@/components/templates/template-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Template } from "@/data/templates";
import { TEMPLATE_CATEGORIES } from "@/data/templates";

const features = [
  {
    icon: Layers,
    title: "Curated catalog",
    text: "Every template is structured for real launches—not filler sections.",
  },
  {
    icon: Zap,
    title: "Built for speed",
    text: "Clean component boundaries so you can extend without rework.",
  },
  {
    icon: ShieldCheck,
    title: "Payment-ready",
    text: "Pricing metadata is modeled for a future Stripe checkout flow.",
  },
] as const;

interface HomePageContentProps {
  featured: Template[];
  templateCount: number;
}

export function HomePageContent({
  featured,
  templateCount,
}: HomePageContentProps) {
  const reduceMotion = useReducedMotion();
  const hoverScale = reduceMotion ? undefined : { scale: 1.02 };
  const tapScale = reduceMotion ? undefined : { scale: 0.98 };

  return (
    <>
      <section className="relative overflow-hidden border-b border-border/50">
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklch,var(--color-border),transparent_35%)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklch,var(--color-border),transparent_35%)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_70%_60%_at_50%_0%,#000_45%,transparent)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -left-1/4 top-0 h-[520px] w-[70%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--color-primary),transparent_78%),transparent)] blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-1/4 bottom-0 h-[420px] w-[60%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--color-primary),transparent_82%),transparent)] blur-3xl opacity-70"
          aria-hidden
        />

        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-20 lg:px-8 lg:pb-32 lg:pt-24">
          <FadeIn y={12}>
            <Badge
              variant="secondary"
              className="mb-6 border border-border/80 bg-card/60 px-3 py-1 text-xs font-medium shadow-sm backdrop-blur-md"
            >
              <Sparkles className="mr-1.5 inline size-3.5 text-primary" />
              Marketplace for landing templates
            </Badge>
          </FadeIn>

          <motion.h1
            className="max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.08] lg:text-6xl lg:leading-[1.06]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
          >
            Ship landing pages that feel{" "}
            <span className="bg-gradient-to-r from-primary via-primary to-foreground/90 bg-clip-text text-transparent">
              premium
            </span>
            <span className="text-foreground">—fast.</span>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg sm:leading-relaxed"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.14 }}
          >
            LandingBase is a focused catalog of production-ready layouts across
            SaaS, hospitality, healthcare, and more. Pick a template, customize,
            and launch—checkout integration comes next.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.22 }}
          >
            <motion.div whileHover={hoverScale} whileTap={tapScale}>
              <Button
                size="lg"
                className="h-11 w-full shadow-md shadow-primary/15 transition-shadow hover:shadow-lg hover:shadow-primary/20 sm:h-12 sm:w-auto sm:px-8"
                asChild
              >
                <Link href="/templates" className="gap-2">
                  Explore templates
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </Button>
            </motion.div>
            <motion.div whileHover={hoverScale} whileTap={tapScale}>
              <Button
                size="lg"
                variant="outline"
                className="h-11 w-full border-border/80 bg-background/40 backdrop-blur-sm transition-colors hover:bg-accent/60 sm:h-12 sm:w-auto sm:px-8"
                asChild
              >
                <Link href="/contact">Talk to us</Link>
              </Button>
            </motion.div>
          </motion.div>

          <motion.p
            className="mt-10 text-xs text-muted-foreground sm:mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.4 }}
          >
            Trusted by designers & founders shipping real pages
          </motion.p>
          <motion.div
            className="mt-3 flex flex-wrap gap-2"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.45 }}
          >
            {["Figma-first", "Next.js-ready", "Accessible patterns"].map(
              (label) => (
                <span
                  key={label}
                  className="rounded-full border border-border/60 bg-card/40 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm transition-colors hover:border-border hover:text-foreground"
                >
                  {label}
                </span>
              ),
            )}
          </motion.div>

          <section
            className="mt-16 border-t border-border/50 pt-14 sm:mt-20 sm:pt-16"
            aria-labelledby="home-benefits-heading"
          >
            <h2 id="home-benefits-heading" className="sr-only">
              Why teams choose LandingBase
            </h2>
            <Stagger className="grid gap-8 sm:grid-cols-3 sm:gap-10">
              {features.map((item) => (
                <motion.div
                  key={item.title}
                  variants={staggerItem}
                  className="flex gap-4"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary shadow-inner ring-1 ring-primary/10">
                    <item.icon className="size-5" aria-hidden />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </Stagger>
          </section>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <FadeIn className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-widest text-primary">
              Spotlight
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Featured templates
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              A rotating set of standout layouts—updated as the catalog grows.
            </p>
          </div>
          <Button
            variant="outline"
            className="shrink-0 border-border/80 transition-all hover:border-primary/40 hover:bg-primary/5"
            asChild
          >
            <Link href="/templates">View all</Link>
          </Button>
        </FadeIn>

        <Stagger className="mt-12 grid gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {featured.map((t, i) => (
            <motion.div key={t.id} variants={staggerItem}>
              <TemplateCard template={t} priority={i < 2} />
            </motion.div>
          ))}
        </Stagger>
      </section>

      <section className="border-y border-border/50 bg-muted/20">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <FadeIn>
            <p className="text-xs font-medium uppercase tracking-widest text-primary">
              Categories
            </p>
            <h2 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Browse by industry
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Six verticals, one consistent quality bar. Filter the full library
              on the templates page.
            </p>
          </FadeIn>

          <Stagger className="mt-10 flex flex-wrap gap-2.5 sm:mt-12">
            {TEMPLATE_CATEGORIES.map((c) => (
              <motion.div key={c} variants={staggerItem}>
                <Button
                  variant="secondary"
                  size="sm"
                  className="rounded-full border border-transparent bg-card/80 px-4 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-border hover:shadow-md"
                  asChild
                >
                  <Link href={`/templates?category=${encodeURIComponent(c)}`}>
                    {c}
                  </Link>
                </Button>
              </motion.div>
            ))}
          </Stagger>

          <FadeIn delay={0.12} className="mt-12 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{templateCount}</span>{" "}
            templates available today—with room to scale.
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-card via-card to-primary/10 p-8 shadow-[0_24px_80px_-24px_color-mix(in_oklch,var(--color-primary),transparent_88%)] sm:p-10 lg:p-14">
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl"
              aria-hidden
            />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Ready when you are
                </h2>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
                  Start with a template that matches your market, then tailor
                  copy and brand. Payments and licensing flows can plug in next.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <motion.div whileHover={hoverScale} whileTap={tapScale}>
                  <Button
                    size="lg"
                    className="h-11 w-full shadow-md shadow-primary/20 sm:h-12 sm:min-w-[180px]"
                    asChild
                  >
                    <Link href="/templates" className="gap-2">
                      Browse catalog
                      <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </Button>
                </motion.div>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-11 w-full border-border/80 bg-background/50 backdrop-blur-sm sm:h-12 sm:min-w-[160px]"
                  asChild
                >
                  <Link href="/contact">Contact sales</Link>
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
