import Link from "next/link";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { LeadForm } from "@/components/forms/lead-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildMetadata } from "@/lib/metadata";
import { serviceDetails } from "@/lib/services-catalog";

export const metadata = buildMetadata({
  title: "Услуги",
  description: "Комплексные логистические решения для бизнеса: FTL, LTL, рефрижераторные и мультимодальные перевозки.",
  path: "/services"
});

export default function ServicesPage() {
  const items = Object.entries(serviceDetails);

  return (
    <>
      <Breadcrumbs items={[{ href: "/services", label: "Услуги" }]} />
      <PageHero title="Услуги" description="Подбираем формат перевозки под ваш груз, бюджет и SLA поставок." />

      <section className="container pb-10">
        <div className="grid gap-4 md:grid-cols-2">
          {items.map(([slug, item]) => (
            <Card key={slug}>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600">{item.shortDescription}</p>
                <Link href={`/services/${slug}`} className="mt-3 inline-flex text-sm font-medium text-cyan-700 hover:underline">
                  Открыть страницу услуги
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container pb-20">
        <LeadForm source="services-page" title="Получить предложение по услугам" />
      </section>
    </>
  );
}
