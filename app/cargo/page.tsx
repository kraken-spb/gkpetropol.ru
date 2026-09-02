import Link from "next/link";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { buildMetadata } from "@/lib/metadata";
import { cargoLandings } from "@/lib/seo-landings";

export const metadata = buildMetadata({
  title: "Перевозки по типам грузов",
  description: "Посадочные страницы по типам грузов.",
  path: "/cargo"
});

export default function CargoIndexPage() {
  const cargoTypes = Object.values(cargoLandings);

  return (
    <>
      <Breadcrumbs items={[{ href: "/cargo", label: "Типы грузов" }]} />
      <PageHero
        title="Перевозки по типам грузов"
        description="Подбираем схему перевозки под особенности груза: температурный режим, габариты, сроки, требования к приемке и сохранности."
      />
      <section className="container pb-20">
        <div className="grid gap-4 md:grid-cols-2">
          {cargoTypes.map((cargo) => (
            <article key={cargo.slug} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">{cargo.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{cargo.description}</p>
              <Link href={`/cargo/${cargo.slug}`} className="mt-4 inline-flex text-sm font-semibold text-cyan-700 hover:underline">
                Подробнее о перевозке
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
