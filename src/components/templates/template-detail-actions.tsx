"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/button";

interface TemplateDetailActionsProps {
  demoUrl: string;
  stripeNote?: boolean;
}

export function TemplateDetailActions({
  demoUrl,
  stripeNote,
}: TemplateDetailActionsProps) {
  const reduceMotion = useReducedMotion();
  const press = reduceMotion ? undefined : { scale: 0.98 };
  const hover = reduceMotion ? undefined : { scale: 1.02 };

  return (
    <div className="mt-6 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <motion.div
          className="flex-1 min-w-[140px]"
          whileHover={hover}
          whileTap={press}
        >
          <Button
            size="lg"
            disabled
            title="Payments coming soon"
            className="h-11 w-full"
          >
            Purchase template
          </Button>
        </motion.div>
        <motion.div
          className="flex-1 min-w-[140px]"
          whileHover={hover}
          whileTap={press}
        >
          <Button
            size="lg"
            variant="outline"
            className="h-11 w-full border-border/80 bg-background/30 backdrop-blur-sm transition-colors hover:bg-accent/50"
            asChild
          >
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gap-2"
            >
              Live demo
              <ExternalLink className="size-4" aria-hidden />
            </a>
          </Button>
        </motion.div>
      </div>
      {stripeNote ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          Checkout will use a payment provider later. Template records already
          support an optional{" "}
          <code className="rounded-md bg-muted px-1.5 py-0.5 text-[0.7rem]">
            stripePriceId
          </code>{" "}
          field for mapping to Stripe prices or similar.
        </p>
      ) : null}
    </div>
  );
}
