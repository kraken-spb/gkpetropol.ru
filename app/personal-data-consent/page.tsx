import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { buildMetadata } from "@/lib/metadata";
import { getPublishedPageBySlug } from "@/server/repositories/page-repository";

export const metadata = buildMetadata({
  title: "Согласие на обработку персональных данных",
  description: "Текст согласия субъекта персональных данных.",
  path: "/personal-data-consent"
});

const fallbackContent = `
Я даю согласие на обработку моих персональных данных ООО "Петрополь" в целях обратной связи и расчета стоимости перевозки.

Согласие действует до достижения целей обработки или до его отзыва в письменной форме.
`;

export default async function PersonalDataConsentPage() {
  const page = await getPublishedPageBySlug("personal-data-consent").catch(() => null);

  return (
    <>
      <Breadcrumbs items={[{ href: "/personal-data-consent", label: "Согласие на обработку персональных данных" }]} />
      <section className="container pb-20 pt-10">
        <h1 className="text-3xl font-bold">{page?.title ?? "Согласие на обработку персональных данных"}</h1>
        <article className="prose mt-6 max-w-none whitespace-pre-line text-slate-700 prose-slate">{page?.content ?? fallbackContent}</article>
      </section>
    </>
  );
}
