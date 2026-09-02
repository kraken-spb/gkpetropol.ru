import Link from "next/link";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { buildMetadata } from "@/lib/metadata";
import { routeLandings } from "@/lib/seo-landings";

export const metadata = buildMetadata({
  title: "Грузоперевозки по направлениям",
  description:
    "Популярные направления грузоперевозок для бизнеса: Санкт-Петербург, Москва, Казань, Екатеринбург, Новосибирск и Самара.",
  path: "/routes"
});

export default function RoutesIndexPage() {
  const routes = Object.values(routeLandings);

  return (
    <>
      <Breadcrumbs items={[{ href: "/routes", label: "Направления" }]} />
      <PageHero
        title="Грузоперевозки по направлениям"
        description="Коммерческие маршруты для регулярных поставок: рассчитываем стоимость, подбираем транспорт и контролируем доставку."
      />
      <section className="container pb-20">
        <div className="grid gap-4 md:grid-cols-2">
          {routes.map((route) => (
            <article key={route.slug} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-cyan-700">
                {route.from} → {route.to}
              </p>
              <h2 className="mt-2 text-xl font-semibold text-slate-900">{route.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{route.description}</p>
              <Link href={`/routes/${route.slug}`} className="mt-4 inline-flex text-sm font-semibold text-cyan-700 hover:underline">
                Подробнее о маршруте
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
