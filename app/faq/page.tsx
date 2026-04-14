import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { buildMetadata } from "@/lib/metadata";
import { listPublishedFaqItems } from "@/server/repositories/faq-repository";

export const metadata = buildMetadata({
  title: "FAQ",
  description: "Ответы на частые вопросы о перевозках и документообороте.",
  path: "/faq"
});

export default async function FaqPage() {
  const faq = await listPublishedFaqItems().catch(() => []);

  return (
    <>
      <Breadcrumbs items={[{ href: "/faq", label: "FAQ" }]} />
      <PageHero title="FAQ" description="Частые вопросы и ответы по работе с нами." />
      <section className="container pb-20">
        <div className="grid gap-3">
          {faq.length ? (
            faq.map((item) => (
              <details key={item.id} className="rounded-xl border p-4">
                <summary className="cursor-pointer font-medium">{item.question}</summary>
                <p className="mt-2 text-sm text-slate-600">{item.answer}</p>
              </details>
            ))
          ) : (
            <p className="text-slate-600">Раздел FAQ будет заполнен через админ-панель.</p>
          )}
        </div>
      </section>
    </>
  );
}
