import Link from "next/link";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { buildMetadata } from "@/lib/metadata";
import { regionLandings } from "@/lib/seo-landings";

export const metadata = buildMetadata({
  title: "Грузоперевозки по регионам",
  description: "SEO-посадочные страницы по направлениям и городам.",
  path: "/regions"
});

export default function RegionsIndexPage() {
  const regions = Object.values(regionLandings);

  return (
    <>
      <Breadcrumbs items={[{ href: "/regions", label: "Регионы" }]} />
      <PageHero
        title="Грузоперевозки по регионам"
        description="Ключевые направления для регулярных B2B-поставок по России: сроки, контроль маршрута и расчет под ваш объем."
      />
      <section className="container pb-20">
        <div className="grid gap-4 md:grid-cols-2">
          {regions.map((region) => (
            <article key={region.slug} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-cyan-700">{region.city}</p>
              <h2 className="mt-2 text-xl font-semibold text-slate-900">{region.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{region.description}</p>
              <Link href={`/regions/${region.slug}`} className="mt-4 inline-flex text-sm font-semibold text-cyan-700 hover:underline">
                Подробнее о направлении
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
