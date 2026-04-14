import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { Card, CardContent } from "@/components/ui/card";
import { buildMetadata } from "@/lib/metadata";
import { listPublishedReviews } from "@/server/repositories/review-repository";

export const metadata = buildMetadata({
  title: "Отзывы",
  description: "Отзывы клиентов о качестве логистического сервиса.",
  path: "/reviews"
});

export default async function ReviewsPage() {
  const reviews = await listPublishedReviews().catch(() => []);

  return (
    <>
      <Breadcrumbs items={[{ href: "/reviews", label: "Отзывы" }]} />
      <PageHero title="Отзывы" description="Оценка сервиса нашими клиентами." />
      <section className="container pb-20">
        <div className="grid gap-4 md:grid-cols-2">
          {reviews.length ? (
            reviews.map((item) => (
              <Card key={item.id}>
                <CardContent className="pt-6">
                  <p className="text-sm">"{item.text}"</p>
                  <p className="mt-4 text-sm font-semibold">{item.authorName}</p>
                  {item.companyName ? <p className="text-xs text-slate-500">{item.companyName}</p> : null}
                </CardContent>
              </Card>
            ))
          ) : (
            <p className="text-slate-600">Отзывы появятся после публикации в админ-панели.</p>
          )}
        </div>
      </section>
    </>
  );
}
