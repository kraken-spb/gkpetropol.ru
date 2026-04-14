import type { Metadata } from "next";

import { siteConfig } from "@/lib/site-config";

type MetadataOptions = {
  title: string;
  description: string;
  path?: string;
};

export function buildMetadata({ title, description, path = "/" }: MetadataOptions): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  const canonical = new URL(path, siteConfig.domain).toString();

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(siteConfig.domain),
    alternates: {
      canonical
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: siteConfig.name,
      type: "website",
      locale: "ru_RU"
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description
    }
  };
}
