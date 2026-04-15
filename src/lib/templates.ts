import type { Template, TemplateCategory } from "@/data/templates";
import { templates } from "@/data/templates";

export function getAllTemplates(): Template[] {
  return [...templates];
}

export function getTemplateBySlug(slug: string): Template | undefined {
  return templates.find((t) => t.slug === slug);
}

export function getFeaturedTemplates(): Template[] {
  return templates.filter((t) => t.isFeatured);
}

export function getTemplatesByCategory(
  category: TemplateCategory,
): Template[] {
  return templates.filter((t) => t.category === category);
}

export function getAllSlugs(): string[] {
  return templates.map((t) => t.slug);
}
