"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FolderOpen, Search, SearchX } from "lucide-react";

import { Stagger, staggerItem } from "@/components/motion/fade-in";
import { TemplateCard } from "@/components/templates/template-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Template } from "@/data/templates";

interface TemplatesResultsProps {
  templates: Template[];
  /** True when `category` query is present but not a known category */
  noMatch?: boolean;
}

type SortKey = "featured" | "price-asc" | "price-desc" | "title";

function templateMatchesQuery(template: Template, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    template.title.toLowerCase().includes(q) ||
    template.shortDescription.toLowerCase().includes(q) ||
    template.category.toLowerCase().includes(q) ||
    template.tags.some((t) => t.toLowerCase().includes(q))
  );
}

function sortTemplates(list: Template[], sort: SortKey): Template[] {
  const next = [...list];
  switch (sort) {
    case "price-asc":
      return next.sort((a, b) => a.price - b.price);
    case "price-desc":
      return next.sort((a, b) => b.price - a.price);
    case "title":
      return next.sort((a, b) => a.title.localeCompare(b.title));
    case "featured":
    default:
      return next.sort((a, b) => {
        if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
        return a.title.localeCompare(b.title);
      });
  }
}

export function TemplatesResults({
  templates,
  noMatch = false,
}: TemplatesResultsProps) {
  const [query, setQuery] = React.useState("");
  const [sort, setSort] = React.useState<SortKey>("featured");

  const filteredSorted = React.useMemo(() => {
    const matched = templates.filter((t) => templateMatchesQuery(t, query));
    return sortTemplates(matched, sort);
  }, [templates, query, sort]);

  if (templates.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mt-14 flex flex-col items-center rounded-3xl border border-dashed border-border/80 bg-muted/15 px-6 py-16 text-center sm:mt-16 sm:py-20"
      >
        <div className="flex size-16 items-center justify-center rounded-2xl bg-card shadow-[0_12px_40px_-16px_rgba(0,0,0,0.45)] ring-1 ring-border/60">
          {noMatch ? (
            <SearchX
              className="size-8 text-muted-foreground"
              strokeWidth={1.5}
              aria-hidden
            />
          ) : (
            <FolderOpen
              className="size-8 text-muted-foreground"
              strokeWidth={1.5}
              aria-hidden
            />
          )}
        </div>
        <h2 className="mt-6 text-xl font-semibold tracking-tight sm:text-2xl">
          {noMatch ? "No templates match this filter" : "Nothing here yet"}
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          {noMatch
            ? "That category isn’t in our catalog. Try another industry or browse the full library."
            : "We’re adding more layouts soon. Browse all templates or pick another category."}
        </p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center">
          <Button className="shadow-md shadow-primary/15" asChild>
            <Link href="/templates">View all templates</Link>
          </Button>
          <Button
            variant="outline"
            className="border-border/80 bg-background/40"
            asChild
          >
            <Link href="/contact">Request a theme</Link>
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="mt-8 space-y-6 sm:mt-10">
      <div className="flex flex-col gap-4 rounded-2xl border border-border/60 bg-card/30 p-4 shadow-sm backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-5">
        <div className="relative min-w-0 flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, tag, or category…"
            className="h-10 border-border/80 bg-background/50 pl-9 pr-3 transition-colors focus-visible:border-primary/45"
            aria-label="Search templates"
          />
        </div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <label htmlFor="template-sort" className="sr-only">
            Sort templates
          </label>
          <select
            id="template-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="h-10 w-full min-w-[10.5rem] rounded-md border border-input bg-background/50 px-3 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto"
          >
            <option value="featured">Featured first</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="title">Title: A–Z</option>
          </select>
        </div>
      </div>

      {filteredSorted.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center rounded-3xl border border-dashed border-border/80 bg-muted/10 px-6 py-14 text-center sm:py-16"
        >
          <div className="flex size-14 items-center justify-center rounded-2xl bg-muted/50 ring-1 ring-border/50">
            <Search
              className="size-7 text-muted-foreground"
              strokeWidth={1.5}
              aria-hidden
            />
          </div>
          <h2 className="mt-5 text-lg font-semibold tracking-tight sm:text-xl">
            No search results
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Nothing matches &ldquo;{query.trim()}&rdquo;. Try a different keyword
            or clear the search.
          </p>
          <Button
            variant="outline"
            className="mt-6 border-border/80"
            type="button"
            onClick={() => setQuery("")}
          >
            Clear search
          </Button>
        </motion.div>
      ) : (
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredSorted.map((t, i) => (
            <motion.div key={t.id} variants={staggerItem}>
              <TemplateCard template={t} priority={i < 3} />
            </motion.div>
          ))}
        </Stagger>
      )}
    </div>
  );
}
