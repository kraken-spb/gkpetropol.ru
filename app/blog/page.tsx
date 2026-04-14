import Link from "next/link";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Блог",
  description: "Статьи о логистике, перевозках и управлении цепочками поставок.",
  path: "/blog"
});

const posts = ["how-to-choose-carrier", "cold-chain-control"];

export default function BlogIndexPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/blog", label: "Блог" }]} />
      <PageHero title="Блог" description="Контентный раздел для SEO и экспертного позиционирования." />
      <section className="container pb-20">
        <ul className="grid gap-2 text-sm text-cyan-700">
          {posts.map((slug) => (
            <li key={slug}>
              <Link href={`/blog/${slug}`} className="hover:underline">
                /blog/{slug}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
