import type { MetadataRoute } from "next";
import { SERIES_1_CARDS } from "@/lib/cards";
import { canonicalUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-28T00:00:00Z");

  const corePages: MetadataRoute.Sitemap = [
    { url: canonicalUrl("/"), lastModified, changeFrequency: "daily", priority: 1.0 },
    { url: canonicalUrl("/submit"), lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: canonicalUrl("/derby"), lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: canonicalUrl("/gear"), lastModified, changeFrequency: "weekly", priority: 0.85 },
    { url: canonicalUrl("/front-office"), lastModified, changeFrequency: "weekly", priority: 0.85 },
    { url: canonicalUrl("/sponsors"), lastModified, changeFrequency: "weekly", priority: 0.85 },
    { url: canonicalUrl("/about"), lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: canonicalUrl("/contact"), lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: canonicalUrl("/privacy"), lastModified, changeFrequency: "yearly", priority: 0.4 },
    { url: canonicalUrl("/terms"), lastModified, changeFrequency: "yearly", priority: 0.4 },
  ];

  const cardPages: MetadataRoute.Sitemap = SERIES_1_CARDS.map((card) => ({
    url: canonicalUrl(`/cards/${card.slug}`),
    lastModified,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [...corePages, ...cardPages];
}
