import Link from "next/link";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { LeadForm } from "@/components/forms/lead-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type ServicePageProps = {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
};

export function ServicePageTemplate({ slug, title, shortDescription, fullDescription }: ServicePageProps) {
  return (
    <>
      <Breadcrumbs items={[{ href: "/services", label: "Услуги" }, { href: `/services/${slug}`, label: title }]} />
      <section className="container py-10 md:py-14">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h1>
        <p className="mt-3 max-w-3xl text-slate-600 md:text-lg">{shortDescription}</p>
      </section>

      <section className="container pb-10">
        <Card>
          <CardContent className="prose max-w-none pt-6 prose-slate">
            <p>{fullDescription}</p>
          </CardContent>
        </Card>
      </section>

      <section className="container pb-8">
        <div className="rounded-xl border bg-slate-50 p-6">
          <h2 className="text-2xl font-bold">Нужна консультация по маршруту?</h2>
          <p className="mt-2 text-slate-600">Подберем оптимальный сценарий и рассчитаем стоимость перевозки.</p>
          <Button asChild className="mt-4">
            <Link href="#lead-form">Получить расчет</Link>
          </Button>
        </div>
      </section>

      <section className="container pb-20">
        <LeadForm source={`service-${slug}`} title={`Заявка по услуге: ${title}`} />
      </section>
    </>
  );
}
