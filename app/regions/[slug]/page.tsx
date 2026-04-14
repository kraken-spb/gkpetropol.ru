import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { LeadForm } from "@/components/forms/lead-form";

export default async function RegionLandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <>
      <Breadcrumbs items={[{ href: "/regions", label: "Регионы" }, { href: `/regions/${slug}`, label: slug }]} />
      <section className="container pt-10">
        <h1 className="text-3xl font-bold">Грузоперевозки в регионе: {slug}</h1>
        <p className="mt-3 text-slate-600">SEO-шаблон страницы региона. Контент управляется из админки через раздел "Страницы".</p>
      </section>
      <section className="container pb-20 pt-8">
        <LeadForm source={`region-${slug}`} title="Запросить расчет по региону" />
      </section>
    </>
  );
}