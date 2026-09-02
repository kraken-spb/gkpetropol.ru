import { notFound } from "next/navigation";

import { LeadForm } from "@/components/forms/lead-form";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { buildMetadata } from "@/lib/metadata";
import { regionLandings, type RegionSlug } from "@/lib/seo-landings";

export function generateStaticParams() {
  return Object.keys(regionLandings).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = regionLandings[slug as RegionSlug];

  if (!page) {
    return buildMetadata({
      title: "Грузоперевозки по регионам",
      description: "Региональные грузоперевозки для бизнеса.",
      path: `/regions/${slug}`
    });
  }

  return buildMetadata({
    title: page.title,
    description: page.description,
    path: `/regions/${page.slug}`
  });
}

export default async function RegionLandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = regionLandings[slug as RegionSlug];

  if (!page) {
    notFound();
  }

  return (
    <>
      <Breadcrumbs items={[{ href: "/regions", label: "Регионы" }, { href: `/regions/${page.slug}`, label: page.city }]} />
      <section className="container py-10">
        <Badge variant="secondary" className="mb-4">
          Направление
        </Badge>
        <h1 className="max-w-4xl text-3xl font-bold leading-tight text-slate-900 md:text-5xl">{page.title}</h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 md:text-lg">{page.lead}</p>
      </section>

      <section className="container grid gap-6 pb-10 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Популярные маршруты</h2>
          <div className="mt-4 grid gap-3">
            {page.routes.map((route) => (
              <div key={route} className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm">
                {route}
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Что входит в работу</h2>
          <div className="mt-4 grid gap-3">
            {page.benefits.map((benefit) => (
              <div key={benefit} className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm">
                {benefit}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container pb-20 pt-2">
        <LeadForm source={`region-${page.slug}`} title={`Рассчитать перевозку: ${page.city}`} />
      </section>
    </>
  );
}
