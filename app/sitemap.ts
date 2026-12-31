import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { getPatterns } from "@/data/queries";
import { siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/catalogue",
    ...categories.map((category) => `/catalogue/${category.slug}`),
    ...getPatterns().map((pattern) => `/patterns/${pattern.slug}`),
  ];

  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}

