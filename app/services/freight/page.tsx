import Link from "next/link";

import { LeadForm } from "@/components/forms/lead-form";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildMetadata } from "@/lib/metadata";

const planningPoints = ["Фиксируем окно подачи транспорта", "Согласовываем график движения", "Устанавливаем KPI по срокам доставки"];

const reasons = [
  {
    title: "Максимальная скорость доставки",
    text: "Без консолидации и промежуточных остановок — груз идет напрямую."
  },
  {
    title: "Полный контроль маршрута",
    text: "Маршрут и график строятся под вашу задачу, а не под общий поток."
  },
  {
    title: "Надежность и сохранность груза",
    text: "Минимум операций — меньше рисков повреждений и потерь."
  },
  {
    title: "Предсказуемый результат",
    text: "Вы заранее знаете, когда груз будет подан и доставлен."
  }
];

const fitCases = [
  "У вас полная загрузка автомобиля",
  "Важны жесткие сроки поставки",
  "Есть регулярные маршруты",
  "Требуется высокий уровень контроля"
];

export const metadata = buildMetadata({
  title: "Полные грузоперевозки (FTL)",
  description: "Выделенный транспорт под ваш груз, сроки и задачи. Зафиксируем условия перевозки и обеспечим полный контроль маршрута.",
  path: "/services/freight"
});

export default function FreightServicePage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/services", label: "Услуги" }, { href: "/services/freight", label: "Полные грузоперевозки (FTL)" }]} />

      <section className="container py-10 md:py-14">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Полные грузоперевозки (FTL)</h1>
        <p className="mt-3 max-w-3xl text-lg text-slate-700">Выделенный транспорт — под ваш груз, ваши сроки и ваши задачи.</p>
      </section>

      <section className="container pb-10">
        <Card className="border-slate-200">
          <CardContent className="pt-6">
            <p className="text-slate-700">
              Когда важны сроки и контроль, FTL становится оптимальным решением. Вы получаете отдельный автомобиль под ваш груз без
              перегрузок, ожиданий и влияния сторонних отправок.
            </p>
            <p className="mt-4 text-slate-700">Мы выстраиваем перевозку под ваши требования:</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
              {planningPoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      <section className="container pb-10">
        <h2 className="text-2xl font-bold tracking-tight">Почему выбирают FTL у нас</h2>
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
            Вы получаете максимально быстрый и управляемый способ доставки, когда логистика работает под вас, а не наоборот.
          </p>
          <p className="mt-3 text-slate-700">Оставьте заявку — подберем транспорт и зафиксируем условия доставки под ваш график.</p>
          <Button asChild className="mt-5">
            <Link href="#lead-form">Оставить заявку</Link>
          </Button>
        </div>
      </section>

      <section className="container pb-20">
        <LeadForm source="service-freight" title="Заявка на полные грузоперевозки (FTL)" />
      </section>
    </>
  );
}
