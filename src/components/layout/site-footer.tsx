import Link from "next/link";
import { Github, Twitter } from "lucide-react";

import { Separator } from "@/components/ui/separator";

const footerLinks = {
  product: [
    { href: "/templates", label: "All templates" },
    { href: "/templates?category=SaaS", label: "SaaS" },
    {
      href: `/templates?category=${encodeURIComponent("Real Estate")}`,
      label: "Real estate",
    },
  ],
} as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border/50 bg-muted/25">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr] md:gap-10">
          <div className="space-y-4">
            <Link
              href="/"
              aria-label="LandingBase — go to homepage"
              className="inline-flex items-center gap-2 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span
                className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-xs font-bold"
                aria-hidden
              >
                LB
              </span>
              <span className="text-lg font-semibold tracking-tight">
                Landing<span className="text-primary">Base</span>
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Curated landing page templates for teams who care about craft.
              Ship faster without sacrificing polish.
            </p>
            <div className="flex gap-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md text-muted-foreground transition-all duration-200 hover:text-foreground hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                aria-label="Twitter (opens in a new tab)"
              >
                <Twitter className="size-5" aria-hidden />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md text-muted-foreground transition-all duration-200 hover:text-foreground hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                aria-label="GitHub (opens in a new tab)"
              >
                <Github className="size-5" aria-hidden />
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground/90">
              Product
            </h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.product.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="rounded-md text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground/90">
              Company
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/contact"
                  className="rounded-md text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Contact
                </Link>
              </li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Privacy policy and terms of use will be published before public
              launch.
            </p>
          </div>
        </div>
        <Separator className="my-10" />
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} LandingBase. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
