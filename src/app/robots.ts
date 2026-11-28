import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const aiBots = [
    "OAI-SearchBot",
    "PerplexityBot",
    "Claude-SearchBot",
    "ChatGPT-User",
    "Claude-User",
    "Perplexity-User",
    "GPTBot",
    "Googlebot",
  ];

  return {
    rules: [
      ...aiBots.map((userAgent) => ({
        userAgent,
        allow: "/",
      })),
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: canonicalUrl("/sitemap.xml"),
  };
}
