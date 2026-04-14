import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildMetadata } from "@/lib/metadata";
import { listPublishedCases } from "@/server/repositories/case-repository";

export const metadata = buildMetadata({
  title: "Кейсы",
  description: "Реализованные проекты перевозок: маршруты, условия и результат.",
  path: "/cases"
});

export default async function CasesPage() {
  const cases = await listPublishedCases().catch(() => []);

  return (
    <>
      <Breadcrumbs items={[{ href: "/cases", label: "Кейсы" }]} />
      <PageHero title="Кейсы" description="Примеры выполненных перевозок и бизнес-результатов клиентов." />
      <section className="container pb-20">
        <div className="grid gap-4 md:grid-cols-2">
          {cases.length ? (
            cases.map((item) => (
              <Card key={item.id}>
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600">{item.description}</p>
                  <p className="mt-2 text-sm"><strong>Маршрут:</strong> {item.route}</p>
                  <p className="text-sm"><strong>Тип груза:</strong> {item.cargoType}</p>
                  <p className="text-sm"><strong>Результат:</strong> {item.result}</p>
                </CardContent>
              </Card>
            ))
          ) : (
            <p className="text-slate-600">Кейсы появятся после публикации в админ-панели.</p>
          )}
        </div>
      </section>
    </>
  );
}
