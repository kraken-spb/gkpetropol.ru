import { notFound } from "next/navigation";

import { ServicePageTemplate } from "@/components/sections/service-page-template";
import { buildMetadata } from "@/lib/metadata";
import { serviceDetails, type ServiceSlug } from "@/lib/services-catalog";
import { getServiceBySlug } from "@/server/repositories/service-repository";

export async function generateStaticParams() {
  return Object.keys(serviceDetails).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const fallback = serviceDetails[slug as ServiceSlug];

  return buildMetadata({
    title: fallback?.title ?? "Услуга",
    description: fallback?.shortDescription ?? "Страница услуги",
    path: `/services/${slug}`
  });
}

export default async function ServiceSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const dbService = await getServiceBySlug(slug).catch(() => null);
  const fallback = serviceDetails[slug as ServiceSlug] ?? null;

  if (!dbService && !fallback) {
    notFound();
  }

  const title = dbService?.title ?? fallback?.title ?? "Услуга";
  const shortDescription = dbService?.shortDescription ?? fallback?.shortDescription ?? "";
  const fullDescription = dbService?.fullDescription ?? fallback?.fullDescription ?? "";

  return (
    <ServicePageTemplate
      slug={slug}
      title={title}
      shortDescription={shortDescription}
      fullDescription={fullDescription}
    />
  );
}
