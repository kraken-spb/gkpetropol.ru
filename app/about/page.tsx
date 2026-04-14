import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { LeadForm } from "@/components/forms/lead-form";
import { buildMetadata } from "@/lib/metadata";
import Image from "next/image";

export const metadata = buildMetadata({
  title: "О компании",
  description: "Петрополь — транспортная компания для B2B-перевозок с акцентом на сроки, прозрачность и управляемость.",
  path: "/about"
});

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/about", label: "О компании" }]} />
      <PageHero title="О компании Петрополь" description="Мы специализируемся на грузоперевозках для бизнеса." />

      <section className="container pb-10">
        <div className="grid gap-6 rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-cyan-50/60 p-6 md:grid-cols-[0.95fr_1.05fr] md:items-stretch md:p-8">
          <div className="relative min-h-[300px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm md:min-h-[560px]">
            <Image
              src="/images/about/director-baev.jpg"
              alt="Генеральный директор ГК Петрополь Баев А.А."
              fill
              sizes="(max-width: 768px) 100vw, 46vw"
              className="object-cover"
              priority
            />
          </div>
          <div className="flex h-full flex-col">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">ГК «Петрополь»</h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700 md:text-base">
              <p>
                ГК «Петрополь» — современная транспортно-логистическая компания, специализирующаяся на грузоперевозках для
                бизнеса по России и международным направлениям. Мы выстраиваем системную логистику для наших клиентов, где
                ключевыми приоритетами являются прозрачность, скорость и управляемость на каждом этапе.
              </p>
              <p>
                Наша команда обладает практическим опытом работы с различными отраслями — от производственных предприятий до
                дистрибуции и e-commerce. Мы понимаем, насколько важны сроки и точность исполнения, поэтому выстраиваем
                процессы таким образом, чтобы клиент всегда имел полный контроль над своими поставками.
              </p>
              <p>
                Особое внимание мы уделяем цифровым инструментам и операционной эффективности, внедряя решения для
                отслеживания грузов и оптимизации маршрутов, что позволяет снижать издержки и минимизировать риски.
              </p>
              <p>
                ГК «Петрополь» — это надежный логистический партнер, который помогает бизнесу расти и уверенно двигаться
                вперед.
              </p>
            </div>
            <p className="mt-auto pt-6 font-semibold text-slate-900">Генеральный директор Баев А.А.</p>
          </div>
        </div>
      </section>
      <section className="container pb-20">
        <LeadForm source="about-page" title="Запросить консультацию" />
      </section>
    </>
  );
}
