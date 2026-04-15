/** Display name used in metadata and UI copy. */
export const siteName = "LandingBase";

/** Default meta description for the site and fallbacks. */
export const defaultDescription =
  "Premium landing page templates for SaaS, restaurants, medical clinics, online courses, marketing agencies, and real estate—built for Next.js and modern stacks.";

/** Used for Open Graph when a page has no specific image. */
export const defaultOgImage =
  "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&h=630&fit=crop&q=80";

/**
 * Canonical site origin for metadata, sitemap, and robots.
 * Set `NEXT_PUBLIC_SITE_URL` in production (e.g. https://your-project.vercel.app).
 */
export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  if (process.env.VERCEL_URL)
    return `https://${process.env.VERCEL_URL.replace(/\/$/, "")}`;
  return "http://localhost:3000";
}
