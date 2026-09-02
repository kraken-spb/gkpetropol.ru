import type { MetadataRoute } from "next";

import { blogPosts, cargoLandings, regionLandings } from "@/lib/seo-landings";
import { siteConfig } from "@/lib/site-config";

const pages = [
  "",
  "/about",
  "/services",
  "/services/freight",
  "/services/partial-load",
  "/services/refrigerated",
  "/services/multimodal",
  "/cases",
  "/reviews",
  "/faq",
  "/regions",
  "/cargo",
  "/blog",
  "/contacts",
  "/privacy-policy",
  "/personal-data-consent"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const landingPages = [
    ...Object.keys(regionLandings).map((slug) => `/regions/${slug}`),
    ...Object.keys(cargoLandings).map((slug) => `/cargo/${slug}`),
    ...Object.keys(blogPosts).map((slug) => `/blog/${slug}`)
  ];

  return [...pages, ...landingPages].map((path) => ({
    url: `${siteConfig.domain}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "daily" : path.startsWith("/blog/") ? "monthly" : "weekly",
    priority: path === "" ? 1 : path.includes("/privacy") || path.includes("/personal-data") ? 0.3 : 0.7
  }));
}
