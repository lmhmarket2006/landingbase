"use client";

import * as React from "react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [submitted, setSubmitted] = React.useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl border border-border/70 bg-card/50 p-6 shadow-[0_16px_48px_-24px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-8"
    >
      <div className="grid gap-2">
        <Label htmlFor="name" className="text-foreground/90">
          Name
        </Label>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          placeholder="Alex Morgan"
          className="h-10 border-border/80 bg-background/40 transition-colors focus-visible:border-primary/50"
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email" className="text-foreground/90">
          Email
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          className="h-10 border-border/80 bg-background/40 transition-colors focus-visible:border-primary/50"
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="message" className="text-foreground/90">
          Message
        </Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Tell us about your project or ask a question."
          className="min-h-[132px] border-border/80 bg-background/40 transition-colors focus-visible:border-primary/50"
          required
        />
      </div>
      <Button
        type="submit"
        className="h-10 w-full shadow-md shadow-primary/15 sm:w-auto sm:px-8"
      >
        Send message
      </Button>
      {submitted ? (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="text-sm text-muted-foreground"
          role="status"
        >
          Thanks—this is a static preview. Wire this form to your API or
          provider when backend work begins.
        </motion.p>
      ) : null}
    </form>
  );
}
