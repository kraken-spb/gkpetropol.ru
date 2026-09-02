import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { buildMetadata } from "@/lib/metadata";
import { blogPosts, type BlogSlug } from "@/lib/seo-landings";

export function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts[slug as BlogSlug];

  if (!post) {
    return buildMetadata({
      title: "Блог о логистике",
      description:
        "Практические материалы о грузоперевозках и управлении логистикой.",
      path: `/blog/${slug}`
    });
  }

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`
  });
}

export default async function BlogPostPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts[slug as BlogSlug];

  if (!post) {
    notFound();
  }

  return (
    <>
      <Breadcrumbs
        items={[
          { href: "/blog", label: "Блог" },
          { href: `/blog/${post.slug}`, label: post.title }
        ]}
      />
      <section className="container pb-20 pt-8">
        <article className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur md:p-10">
          <div className="prose prose-slate max-w-none">
            <h1>{post.title}</h1>
            <p>{post.intro}</p>
            {post.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                <p>{section.text}</p>
              </section>
            ))}
          </div>
        </article>
      </section>
    </>
  );
}
