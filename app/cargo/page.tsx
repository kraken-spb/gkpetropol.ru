import Link from "next/link";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Типы грузов",
  description: "Посадочные страницы по типам грузов.",
  path: "/cargo"
});

const cargo = ["food", "pharma", "electronics", "oversized"];

export default function CargoIndexPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/cargo", label: "Типы грузов" }]} />
      <PageHero title="Типы грузов" description="Раздел для SEO-страниц по типам перевозимых грузов." />
      <section className="container pb-20">
        <ul className="grid gap-2 text-sm text-cyan-700">
          {cargo.map((slug) => (
            <li key={slug}>
              <Link href={`/cargo/${slug}`} className="hover:underline">
                /cargo/{slug}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
