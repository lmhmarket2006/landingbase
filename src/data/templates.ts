export type TemplateCategory =
  | "SaaS"
  | "Restaurant"
  | "Medical Clinic"
  | "Online Course"
  | "Marketing Agency"
  | "Real Estate";

/**
 * Landing page template record. `stripePriceId` is reserved for a future
 * checkout flow (e.g. Stripe Payment Links or Checkout Sessions).
 */
export interface Template {
  id: string;
  title: string;
  slug: string;
  category: TemplateCategory;
  shortDescription: string;
  fullDescription: string;
  /** Price in USD for display; billing integration will map to `stripePriceId`. */
  price: number;
  stripePriceId?: string;
  previewImage: string;
  gallery: string[];
  features: string[];
  tags: string[];
  isFeatured: boolean;
  demoUrl: string;
}

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  "SaaS",
  "Restaurant",
  "Medical Clinic",
  "Online Course",
  "Marketing Agency",
  "Real Estate",
];

export const templates: Template[] = [
  {
    id: "tpl-001",
    title: "Nimbus SaaS",
    slug: "nimbus-saas",
    category: "SaaS",
    shortDescription:
      "Conversion-focused SaaS hero with pricing, social proof, and feature grid.",
    fullDescription:
      "Nimbus is built for modern B2B SaaS launches. It pairs a bold hero with crisp typography, a trust bar for logos, an interactive pricing section with annual toggle, and a polished FAQ. Sections are modular so you can reorder blocks without breaking the layout rhythm.",
    price: 79,
    previewImage:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&h=750&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200&h=750&fit=crop&q=80",
    ],
    features: [
      "Responsive 12-column layout",
      "Pricing with highlight tier",
      "Testimonials carousel-ready structure",
      "Blog teaser section",
      "Accessible focus states",
    ],
    tags: ["B2B", "dashboard", "pricing", "startup"],
    isFeatured: true,
    demoUrl: "https://example.com/demo/nimbus-saas",
  },
  {
    id: "tpl-002",
    title: "Velocity Analytics",
    slug: "velocity-analytics",
    category: "SaaS",
    shortDescription:
      "Dark-mode analytics narrative with metrics, integrations, and CTA strip.",
    fullDescription:
      "Velocity targets data-heavy products. The landing emphasizes KPI callouts, integration logos, and a split layout for product storytelling. Ideal for analytics, observability, or developer tools that need a credible, technical aesthetic.",
    price: 89,
    previewImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=750&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1200&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=1200&h=750&fit=crop&q=80",
    ],
    features: [
      "Dark theme optimized",
      "Metric highlight cards",
      "Code-friendly monospace accents",
      "Integrations grid",
      "Sticky subnav pattern",
    ],
    tags: ["analytics", "devtools", "dark UI"],
    isFeatured: true,
    demoUrl: "https://example.com/demo/velocity-analytics",
  },
  {
    id: "tpl-003",
    title: "Bistro Noir",
    slug: "bistro-noir",
    category: "Restaurant",
    shortDescription:
      "Elegant restaurant landing with menu highlights, hours, and reservations CTA.",
    fullDescription:
      "Bistro Noir blends editorial photography with a warm palette. Showcase chef story, signature dishes, opening hours, and a reservation call-to-action. Typography leans classic to suit fine dining while staying readable on mobile.",
    price: 59,
    previewImage:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=750&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&h=750&fit=crop&q=80",
    ],
    features: [
      "Full-bleed hero imagery",
      "Menu category blocks",
      "Location & hours module",
      "Map embed placeholder",
      "Mobile-first navigation",
    ],
    tags: ["dining", "hospitality", "menu"],
    isFeatured: false,
    demoUrl: "https://example.com/demo/bistro-noir",
  },
  {
    id: "tpl-004",
    title: "ClearCare Clinic",
    slug: "clearcare-clinic",
    category: "Medical Clinic",
    shortDescription:
      "Trust-first clinic layout with services, providers, and appointment focus.",
    fullDescription:
      "ClearCare is designed for outpatient clinics and specialty practices. Emphasize credentials, services, insurance notes, and a calm visual system. Patient journey sections guide visitors from awareness to booking without clutter.",
    price: 69,
    previewImage:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=750&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1200&h=750&fit=crop&q=80",
    ],
    features: [
      "Provider cards",
      "Services grid with icons",
      "HIPAA-minded content blocks (placeholder copy)",
      "Insurance & FAQs",
      "Accessible color contrast",
    ],
    tags: ["healthcare", "appointments", "trust"],
    isFeatured: true,
    demoUrl: "https://example.com/demo/clearcare-clinic",
  },
  {
    id: "tpl-005",
    title: "Academy Pro",
    slug: "academy-pro",
    category: "Online Course",
    shortDescription:
      "Course sales page with curriculum, instructor, and enrollment CTA.",
    fullDescription:
      "Academy Pro helps educators sell cohorts and self-paced programs. Modules break down the syllabus, outcomes, and bonuses. Social proof and guarantee sections reduce friction for first-time buyers.",
    price: 64,
    previewImage:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=750&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&h=750&fit=crop&q=80",
    ],
    features: [
      "Module timeline",
      "Instructor spotlight",
      "FAQ accordion-ready",
      "Bonus stack layout",
      "Enrollment sticky bar",
    ],
    tags: ["education", "cohort", "e-learning"],
    isFeatured: false,
    demoUrl: "https://example.com/demo/academy-pro",
  },
  {
    id: "tpl-006",
    title: "Studio North",
    slug: "studio-north",
    category: "Marketing Agency",
    shortDescription:
      "Bold agency portfolio with case studies, process, and lead capture.",
    fullDescription:
      "Studio North is for creative and growth agencies. Case study cards, a transparent process timeline, and services matrix help prospects understand how you work before they ever book a call.",
    price: 74,
    previewImage:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1200&h=750&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&h=750&fit=crop&q=80",
    ],
    features: [
      "Case study grid",
      "Process steps",
      "Team section",
      "Lead form block",
      "Marquee logo strip",
    ],
    tags: ["agency", "portfolio", "leads"],
    isFeatured: true,
    demoUrl: "https://example.com/demo/studio-north",
  },
  {
    id: "tpl-007",
    title: "Horizon Estates",
    slug: "horizon-estates",
    category: "Real Estate",
    shortDescription:
      "Luxury listings layout with search cues, featured properties, and agent bio.",
    fullDescription:
      "Horizon Estates highlights premium listings with large imagery, key stats, and neighborhood storytelling. Agent credibility blocks and a secondary CTA for valuations round out the experience.",
    price: 84,
    previewImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=750&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=750&fit=crop&q=80",
    ],
    features: [
      "Listing cards with specs",
      "Neighborhood highlights",
      "Agent profile module",
      "Mortgage calculator placeholder",
      "Open house callouts",
    ],
    tags: ["listings", "luxury", "broker"],
    isFeatured: false,
    demoUrl: "https://example.com/demo/horizon-estates",
  },
  {
    id: "tpl-008",
    title: "Sage Wellness",
    slug: "sage-wellness",
    category: "Medical Clinic",
    shortDescription:
      "Holistic wellness clinic with programs, testimonials, and soft CTAs.",
    fullDescription:
      "Sage Wellness suits holistic and wellness-focused practices. Earthy tones, program cards, and gentle CTAs create an inviting tone while keeping medical disclaimers easy to slot in.",
    price: 62,
    previewImage:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&h=750&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&h=750&fit=crop&q=80",
    ],
    features: [
      "Program overview cards",
      "Soft gradient backgrounds",
      "Testimonial spotlight",
      "Newsletter capture",
      "Flexible CTA zones",
    ],
    tags: ["wellness", "holistic", "calm UI"],
    isFeatured: false,
    demoUrl: "https://example.com/demo/sage-wellness",
  },
  {
    id: "tpl-009",
    title: "Citrus Eats",
    slug: "citrus-eats",
    category: "Restaurant",
    shortDescription:
      "Bright fast-casual landing with delivery emphasis and promo banner.",
    fullDescription:
      "Citrus Eats targets fast-casual brands. Promo banner, category chips, and delivery partner logos help you communicate speed and convenience. Built for high-turnover menus and seasonal campaigns.",
    price: 54,
    previewImage:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&h=750&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&h=750&fit=crop&q=80",
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1200&h=750&fit=crop&q=80",
    ],
    features: [
      "Promo ribbon pattern",
      "Category chips",
      "Delivery partner row",
      "Location finder block",
      "High-energy imagery slots",
    ],
    tags: ["fast casual", "delivery", "promo"],
    isFeatured: false,
    demoUrl: "https://example.com/demo/citrus-eats",
  },
];
