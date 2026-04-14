import Link from "next/link";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Перевозки по регионам",
  description: "SEO-посадочные страницы по направлениям и городам.",
  path: "/regions"
});

const regions = ["moscow", "kazan", "ekaterinburg", "novosibirsk"];

export default function RegionsIndexPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/regions", label: "Регионы" }]} />
      <PageHero title="Перевозки по регионам" description="Раздел для SEO-посадочных страниц по городам и направлениям." />
      <section className="container pb-20">
        <ul className="grid gap-2 text-sm text-cyan-700">
          {regions.map((slug) => (
            <li key={slug}>
              <Link href={`/regions/${slug}`} className="hover:underline">
                /regions/{slug}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
