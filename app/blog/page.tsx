import Link from "next/link";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { buildMetadata } from "@/lib/metadata";
import { blogPosts } from "@/lib/seo-landings";

export const metadata = buildMetadata({
  title: "Блог о логистике и грузоперевозках",
  description: "Практические статьи о перевозках, выборе транспортной компании и контроле поставок.",
  path: "/blog"
});

export default function BlogIndexPage() {
  const posts = Object.values(blogPosts);

  return (
    <>
      <Breadcrumbs items={[{ href: "/blog", label: "Блог" }]} />
      <PageHero title="Блог о логистике" description="Разбираем практические вопросы перевозок, контроля сроков и выбора подрядчиков." />
      <section className="container pb-20">
        <div className="grid gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <article key={post.slug} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">{post.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{post.description}</p>
              <Link href={`/blog/${post.slug}`} className="mt-4 inline-flex text-sm font-semibold text-cyan-700 hover:underline">
                Читать статью
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
