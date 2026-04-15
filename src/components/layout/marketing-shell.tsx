import type { ReactNode } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageTransition } from "@/components/layout/page-transition";
import { SkipLink } from "@/components/layout/skip-link";
import { MotionProvider } from "@/components/motion/motion-provider";

export function MarketingShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <SiteHeader />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 scroll-mt-20 bg-[linear-gradient(to_bottom,color-mix(in_oklch,var(--color-background),transparent)_0%,var(--color-background)_32rem)] outline-none focus:outline-none"
      >
        <MotionProvider>
          <PageTransition>{children}</PageTransition>
        </MotionProvider>
      </main>
      <SiteFooter />
    </div>
  );
}
