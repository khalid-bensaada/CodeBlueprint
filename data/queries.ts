import { categories } from "@/data/categories";
import { patterns } from "@/data/patterns";
import type { CategorySlug } from "@/types/pattern";

export function getPatterns() {
  return patterns;
}

export function getPatternBySlug(slug: string) {
  return patterns.find((pattern) => pattern.slug === slug);
}

export function getPatternsByCategory(category: CategorySlug) {
  return patterns.filter((pattern) => pattern.category === category);
}

export function getCategoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}
