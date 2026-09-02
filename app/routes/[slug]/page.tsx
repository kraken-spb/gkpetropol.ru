import { notFound } from "next/navigation";

import { LeadForm } from "@/components/forms/lead-form";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { buildMetadata } from "@/lib/metadata";
import { routeLandings, type RouteSlug } from "@/lib/seo-landings";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return Object.keys(routeLandings).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = routeLandings[slug as RouteSlug];

  if (!page) {
    return buildMetadata({
      title: "Грузоперевозки по направлениям",
      description: "Маршрутные грузоперевозки для бизнеса.",
      path: `/routes/${slug}`
    });
  }

  return buildMetadata({
    title: page.title,
    description: page.description,
    path: `/routes/${page.slug}`
  });
}

export default async function RouteLandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = routeLandings[slug as RouteSlug];

  if (!page) {
    notFound();
  }

  return (
    <>
      <Breadcrumbs items={[{ href: "/routes", label: "Направления" }, { href: `/routes/${page.slug}`, label: `${page.from} — ${page.to}` }]} />
      <section className="container py-10">
        <Badge variant="secondary" className="mb-4">
          Маршрут
        </Badge>
        <h1 className="max-w-4xl text-3xl font-bold leading-tight text-slate-900 md:text-5xl">{page.title}</h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 md:text-lg">{page.lead}</p>
      </section>

      <section className="container grid gap-6 pb-10 md:grid-cols-3">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Форматы перевозки</h2>
          <div className="mt-4 grid gap-3">
            {page.services.map((service) => (
              <div key={service} className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm">
                {service}
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Типы грузов</h2>
          <div className="mt-4 grid gap-3">
            {page.cargo.map((cargo) => (
              <div key={cargo} className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm">
                {cargo}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-cyan-100 bg-cyan-50 p-5">
          <h2 className="text-2xl font-semibold text-slate-900">Результат</h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-700">{page.result}</p>
          <p className="mt-4 text-sm font-semibold text-cyan-800">{siteConfig.company.phone}</p>
        </div>
      </section>

      <section className="container pb-20 pt-2">
        <LeadForm source={`route-${page.slug}`} title={`Рассчитать маршрут ${page.from} — ${page.to}`} />
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: page.title,
            description: page.description,
            provider: {
              "@type": "Organization",
              name: siteConfig.company.legalName,
              telephone: siteConfig.company.phone,
              email: siteConfig.company.email
            },
            areaServed: [page.from, page.to]
          })
        }}
      />
    </>
  );
}
