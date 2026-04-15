import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { siteName } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Page not found",
  description: `The page you requested could not be found on ${siteName}.`,
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-4">
      <p className="text-sm font-medium tabular-nums text-muted-foreground">
        404
      </p>
      <h1 className="max-w-md text-center text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
        This page doesn&apos;t exist
      </h1>
      <p className="max-w-sm text-center text-sm text-muted-foreground">
        The link may be broken or the page was removed.
      </p>
      <Button asChild className="shadow-md shadow-primary/15">
        <Link href="/">Back home</Link>
      </Button>
    </div>
  );
}
