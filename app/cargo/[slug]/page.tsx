import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { LeadForm } from "@/components/forms/lead-form";

export default async function CargoLandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <>
      <Breadcrumbs items={[{ href: "/cargo", label: "Типы грузов" }, { href: `/cargo/${slug}`, label: slug }]} />
      <section className="container pt-10">
        <h1 className="text-3xl font-bold">Перевозка груза: {slug}</h1>
        <p className="mt-3 text-slate-600">Шаблон страницы по типу груза. Контент можно расширять через БД и админку.</p>
      </section>
      <section className="container pb-20 pt-8">
        <LeadForm source={`cargo-${slug}`} title="Оставить заявку по типу груза" />
      </section>
    </>
  );
}