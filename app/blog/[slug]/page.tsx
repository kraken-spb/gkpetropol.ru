import { Breadcrumbs } from "@/components/layout/breadcrumbs";

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <>
      <Breadcrumbs items={[{ href: "/blog", label: "Блог" }, { href: `/blog/${slug}`, label: slug }]} />
      <article className="container prose max-w-none py-10 prose-slate">
        <h1>Статья: {slug}</h1>
        <p>Шаблон статьи. Подключите CMS-логику или Prisma-модель для публикации материалов из админки.</p>
      </article>
    </>
  );
}