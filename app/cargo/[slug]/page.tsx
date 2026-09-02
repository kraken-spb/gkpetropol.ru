import { notFound } from "next/navigation";

import { LeadForm } from "@/components/forms/lead-form";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { buildMetadata } from "@/lib/metadata";
import { cargoLandings, type CargoSlug } from "@/lib/seo-landings";

export function generateStaticParams() {
  return Object.keys(cargoLandings).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = cargoLandings[slug as CargoSlug];

  if (!page) {
    return buildMetadata({
      title: "Перевозки по типам грузов",
      description: "Грузоперевозки для разных типов грузов.",
      path: `/cargo/${slug}`
    });
  }

  return buildMetadata({
    title: page.title,
    description: page.description,
    path: `/cargo/${page.slug}`
  });
}

export default async function CargoLandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = cargoLandings[slug as CargoSlug];

  if (!page) {
    notFound();
  }

  return (
    <>
      <Breadcrumbs items={[{ href: "/cargo", label: "Типы грузов" }, { href: `/cargo/${page.slug}`, label: page.title }]} />
      <section className="container py-10">
        <Badge variant="secondary" className="mb-4">
          Тип груза
        </Badge>
        <h1 className="max-w-4xl text-3xl font-bold leading-tight text-slate-900 md:text-5xl">{page.title}</h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 md:text-lg">{page.lead}</p>
      </section>

      <section className="container grid gap-6 pb-10 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Подходит для</h2>
          <div className="mt-4 grid gap-3">
            {page.suitableFor.map((item) => (
              <div key={item} className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm">
                {item}
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Как снижаем риски</h2>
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
        <LeadForm source={`cargo-${page.slug}`} title="Рассчитать перевозку груза" />
      </section>
    </>
  );
}
