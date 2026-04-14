import type { MetadataRoute } from "next";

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
  "/contacts",
  "/privacy-policy",
  "/personal-data-consent"
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({
    url: `${siteConfig.domain}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1 : 0.7
  }));
}
