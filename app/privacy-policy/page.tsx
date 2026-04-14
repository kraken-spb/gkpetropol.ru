import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { buildMetadata } from "@/lib/metadata";
import { getPublishedPageBySlug } from "@/server/repositories/page-repository";

export const metadata = buildMetadata({
  title: "Политика обработки персональных данных",
  description: "Политика обработки и защиты персональных данных.",
  path: "/privacy-policy"
});

const fallbackContent = `
1. Общие положения.
2. Состав персональных данных.
3. Цели обработки.
4. Правовые основания.
5. Порядок и условия обработки.
6. Права субъекта персональных данных.
7. Контакты оператора.
`;

export default async function PrivacyPolicyPage() {
  const page = await getPublishedPageBySlug("privacy-policy").catch(() => null);

  return (
    <>
      <Breadcrumbs items={[{ href: "/privacy-policy", label: "Политика обработки персональных данных" }]} />
      <section className="container pb-20 pt-10">
        <h1 className="text-3xl font-bold">{page?.title ?? "Политика обработки персональных данных"}</h1>
        <article className="prose mt-6 max-w-none whitespace-pre-line text-slate-700 prose-slate">{page?.content ?? fallbackContent}</article>
      </section>
    </>
  );
}
