import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { LeadForm } from "@/components/forms/lead-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "Контакты",
  description: "Контакты и реквизиты транспортной компании Петрополь.",
  path: "/contacts"
});

export default function ContactsPage() {
  const mapQuery = encodeURIComponent(siteConfig.company.address);

  return (
    <>
      <Breadcrumbs items={[{ href: "/contacts", label: "Контакты" }]} />
      <PageHero title="Контакты" description="Свяжитесь с нами удобным способом: телефон, email, мессенджеры." />

      <section className="container pb-10">
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Реквизиты</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-slate-700">
              <p>{siteConfig.company.legalName}</p>
              <p>ИНН: {siteConfig.company.inn}</p>
              <p>ОГРН: {siteConfig.company.ogrn}</p>
              <p>Адрес: {siteConfig.company.address}</p>
              <p>Телефон: {siteConfig.company.phone}</p>
              <p>Email: {siteConfig.company.email}</p>
              <p>Режим работы: {siteConfig.company.workHours}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Карта</CardTitle>
            </CardHeader>
            <CardContent>
              <iframe
                title="Карта офиса"
                className="h-72 w-full rounded"
                src={`https://yandex.ru/map-widget/v1/?text=${mapQuery}&z=16`}
                loading="lazy"
              />
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="container pb-20">
        <LeadForm source="contacts-page" title="Оставить заявку" />
      </section>
    </>
  );
}
