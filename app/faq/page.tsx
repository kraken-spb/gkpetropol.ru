import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";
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
      <PageHero
        title="FAQ"
        description="Частые вопросы о расчете, сроках, документах и контроле грузоперевозок."
      />
      <section className="container pb-20">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.45fr]">
          <aside className="rounded-2xl border border-cyan-100 bg-cyan-50/80 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-800">
              Ответы без лишней воды
            </p>
            <h2 className="mt-3 text-2xl font-bold text-slate-900">
              Что обычно важно уточнить до заявки
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Собрали вопросы, которые чаще всего возникают перед расчетом
              перевозки. Если задача нестандартная, оставьте заявку — менеджер
              уточнит детали и предложит рабочий вариант.
            </p>
            <div className="mt-6 rounded-xl bg-white p-4 text-sm shadow-sm">
              <p className="font-semibold text-slate-900">
                Нужен быстрый ответ?
              </p>
              <p className="mt-1 text-slate-600">{siteConfig.company.phone}</p>
              <p className="text-slate-600">{siteConfig.company.email}</p>
            </div>
          </aside>

          <div className="grid gap-3">
            {faq.length ? (
              faq.map((item) => (
                <details
                  key={item.id}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-cyan-200 hover:shadow-md"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                    <span>{item.question}</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-lg text-cyan-700 transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-600">
                    {item.answer}
                  </p>
                </details>
              ))
            ) : (
              <p className="text-slate-600">
                Раздел FAQ будет заполнен через админ-панель.
              </p>
            )}
          </div>
        </div>
      </section>

      {faq.length ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faq.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.answer
                }
              }))
            })
          }}
        />
      ) : null}
    </>
  );
}
