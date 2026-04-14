import Link from "next/link";

import { LeadForm } from "@/components/forms/lead-form";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildMetadata } from "@/lib/metadata";

const reasons = [
  {
    title: "Оптимизация маршрута под задачу",
    text: "Комбинируем автомобильные, железнодорожные и морские участки, выбирая наиболее эффективную связку."
  },
  {
    title: "Снижение затрат на длинных плечах",
    text: "Используем сильные стороны каждого вида транспорта для минимизации стоимости."
  },
  {
    title: "Контроль всей цепочки поставки",
    text: "Вы получаете единое управление маршрутом, а не набор разрозненных перевозок."
  },
  {
    title: "Гибкость логистических решений",
    text: "Адаптируем маршрут под ограничения, сроки и особенности груза."
  }
];

const fitCases = [
  "Перевозка проходит через несколько регионов или стран",
  "Важно снизить стоимость на длинных маршрутах",
  "Есть ограничения по инфраструктуре или срокам",
  "Требуется комплексное логистическое решение"
];

export const metadata = buildMetadata({
  title: "Мультимодальные перевозки",
  description: "Оптимальный маршрут за счет комбинации видов транспорта. Берем на себя управление всей цепочкой мультимодальной перевозки.",
  path: "/services/multimodal"
});

export default function MultimodalServicePage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/services", label: "Услуги" }, { href: "/services/multimodal", label: "Мультимодальные перевозки" }]} />

      <section className="container py-10 md:py-14">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Мультимодальные перевозки</h1>
        <p className="mt-3 max-w-3xl text-lg text-slate-700">Оптимальный маршрут — за счет комбинации видов транспорта.</p>
      </section>

      <section className="container pb-10">
        <Card className="border-slate-200">
          <CardContent className="pt-6">
            <p className="text-slate-700">
              Когда стандартные решения не работают, мы собираем маршрут из нескольких видов транспорта и добиваемся лучшего
              баланса между сроками и стоимостью. Мультимодальная схема позволяет эффективно решать задачи межрегиональных и
              международных перевозок любой сложности.
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="container pb-10">
        <h2 className="text-2xl font-bold tracking-tight">Почему выбирают нас</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {reasons.map((item) => (
            <Card key={item.title} className="border-slate-200 bg-white/95">
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">{item.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container pb-8">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-2xl font-bold tracking-tight">Идеально подходит, если:</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
            {fitCases.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container pb-8">
        <div className="rounded-xl border border-cyan-200 bg-gradient-to-r from-cyan-50 to-white p-6">
          <h2 className="text-2xl font-bold tracking-tight">Результат</h2>
          <p className="mt-3 max-w-3xl text-slate-700">
            Вы получаете сбалансированную логистику, где маршрут, сроки и стоимость работают как единая система.
          </p>
          <p className="mt-3 text-slate-700">
            Оставьте заявку — разработаем оптимальный маршрут под вашу задачу и возьмем на себя управление всей цепочкой перевозки.
          </p>
          <Button asChild className="mt-5">
            <Link href="#lead-form">Оставить заявку</Link>
          </Button>
        </div>
      </section>

      <section className="container pb-20">
        <LeadForm source="service-multimodal" title="Заявка на мультимодальные перевозки" />
      </section>
    </>
  );
}
