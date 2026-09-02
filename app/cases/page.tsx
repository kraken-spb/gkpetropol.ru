import Image from "next/image";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { buildMetadata } from "@/lib/metadata";
import { listPublishedCases } from "@/server/repositories/case-repository";

export const metadata = buildMetadata({
  title: "Кейсы",
  description:
    "Реализованные проекты перевозок: маршруты, условия и результат.",
  path: "/cases"
});

export default async function CasesPage() {
  const cases = await listPublishedCases().catch(() => []);

  return (
    <>
      <Breadcrumbs items={[{ href: "/cases", label: "Кейсы" }]} />
      <PageHero
        title="Кейсы"
        description="Примеры выполненных перевозок и бизнес-результатов клиентов."
      />
      <section className="container pb-20">
        <div className="grid gap-5 md:grid-cols-2">
          {cases.length ? (
            cases.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-100 to-cyan-50 text-sm font-medium text-slate-500">
                      Изображение кейса
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/10 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-100">
                      {item.route}
                    </p>
                    <h2 className="mt-2 text-xl font-bold leading-tight text-white md:text-2xl">
                      {item.title}
                    </h2>
                  </div>
                </div>
                <div className="space-y-4 p-5">
                  <p className="text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                  <div className="grid gap-3 text-sm sm:grid-cols-2">
                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                        Груз
                      </p>
                      <p className="mt-1 font-medium text-slate-800">
                        {item.cargoType}
                      </p>
                    </div>
                    <div className="rounded-xl bg-cyan-50 p-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700">
                        Результат
                      </p>
                      <p className="mt-1 font-medium text-slate-800">
                        {item.result}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <p className="text-slate-600">
              Кейсы появятся после публикации в админ-панели.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
