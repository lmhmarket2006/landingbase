"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

import type { Template } from "@/data/templates";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface TemplateCardProps {
  template: Template;
  className?: string;
  priority?: boolean;
}

export function TemplateCard({
  template,
  className,
  priority = false,
}: TemplateCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      className={cn("h-full", className)}
    >
      <Card className="group flex h-full flex-col overflow-hidden rounded-2xl border-border/70 bg-card/60 shadow-[0_2px_24px_-8px_rgba(0,0,0,0.35)] backdrop-blur-sm transition-[box-shadow,border-color] duration-300 hover:border-primary/25 hover:shadow-[0_20px_48px_-12px_color-mix(in_oklch,var(--color-primary),transparent_82%)]">
        <Link
          href={`/templates/${template.slug}`}
          className="block rounded-t-2xl outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          aria-label={`View ${template.title} template`}
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-muted">
            <Image
              src={template.previewImage}
              alt={`${template.title} preview`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              priority={priority}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/25 to-transparent transition-opacity duration-300 group-hover:via-background/35" />
            <div className="absolute left-3 top-3 flex flex-wrap gap-2 sm:left-4 sm:top-4">
              <Badge
                variant="secondary"
                className="border-0 bg-background/85 text-foreground shadow-md backdrop-blur-md"
              >
                {template.category}
              </Badge>
              {template.isFeatured ? (
                <Badge className="gap-1 border-0 shadow-md">
                  <Sparkles className="size-3" aria-hidden />
                  Featured
                </Badge>
              ) : null}
            </div>
          </div>
        </Link>
        <CardHeader className="space-y-2 px-5 pb-2 pt-5 sm:px-6 sm:pt-6">
          <h3 className="text-lg font-semibold leading-snug tracking-tight">
            <Link
              href={`/templates/${template.slug}`}
              className="rounded-md transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {template.title}
            </Link>
          </h3>
          <CardDescription className="line-clamp-2 text-sm leading-relaxed">
            {template.shortDescription}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1 px-5 pb-3 sm:px-6">
          <div className="flex flex-wrap gap-1.5">
            {template.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-lg bg-muted/80 px-2 py-0.5 text-xs font-medium text-muted-foreground ring-1 ring-border/40 transition-colors group-hover:text-foreground/90"
              >
                {tag}
              </span>
            ))}
          </div>
        </CardContent>
        <CardFooter className="mt-auto flex items-center justify-between gap-3 border-t border-border/50 bg-muted/15 px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              From
            </p>
            <p className="text-xl font-semibold tracking-tight">
              ${template.price}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="shrink-0 border-border/80 transition-all hover:border-primary/40 hover:bg-primary/8"
            asChild
          >
            <Link
              href={`/templates/${template.slug}`}
              className="gap-1.5"
              aria-label={`View details for ${template.title}`}
            >
              View details
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
