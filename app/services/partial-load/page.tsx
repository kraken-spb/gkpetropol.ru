import Link from "next/link";

import { LeadForm } from "@/components/forms/lead-form";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildMetadata } from "@/lib/metadata";

const valuePoints = [
  "Снижение логистических затрат до 30–50%",
  "Прогнозируемые сроки доставки без плавающих дат",
  "Контроль груза на всем маршруте"
];

const reasons = [
  {
    title: "Экономия без компромиссов",
    text: "Вы платите только за фактический объем, без лишних расходов."
  },
  {
    title: "Стабильные сроки",
    text: "Работаем по выстроенным маршрутам с регулярными отправками."
  },
  {
    title: "Прозрачность на каждом этапе",
    text: "Вы всегда понимаете, где находится груз и когда он прибудет."
  },
  {
    title: "Гибкость поставок",
    text: "Отправляйте столько, сколько нужно, без ожидания полной загрузки."
  }
];

const fitCases = [
  "У вас небольшие или средние партии груза",
  "Поставки идут регулярно",
  "Важно снизить стоимость логистики",
  "Нет необходимости в срочной доставке FTL"
];

export const metadata = buildMetadata({
  title: "Сборные грузы (LTL)",
  description: "Платите только за место, которое занимает ваш груз. Рассчитаем оптимальный формат LTL-перевозки под ваш объем.",
  path: "/services/partial-load"
});

export default function PartialLoadServicePage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/services", label: "Услуги" }, { href: "/services/partial-load", label: "Сборные грузы (LTL)" }]} />

      <section className="container py-10 md:py-14">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Сборные грузы (LTL)</h1>
        <p className="mt-3 max-w-3xl text-lg text-slate-700">Платите только за место, которое занимает ваш груз.</p>
      </section>

      <section className="container pb-10">
        <Card className="border-slate-200">
          <CardContent className="pt-6">
            <p className="text-slate-700">
              Не нужно переплачивать за целую машину, если у вас небольшая партия. С LTL вы получаете оптимальную стоимость
              доставки при сохранении полного контроля над поставкой.
            </p>
            <p className="mt-4 text-slate-700">
              Мы объединяем грузы по направлениям и формируем регулярные отправки, благодаря чему вы получаете:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
              {valuePoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      <section className="container pb-10">
        <h2 className="text-2xl font-bold tracking-tight">Почему выбирают LTL у нас</h2>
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
            Вы получаете дешевле, чем отдельная машина, но надежнее, чем разовые перевозки без системы.
          </p>
          <p className="mt-3 text-slate-700">Оставьте заявку, рассчитаем стоимость и предложим оптимальный вариант доставки под ваш объем.</p>
          <Button asChild className="mt-5">
            <Link href="#lead-form">Рассчитать стоимость</Link>
          </Button>
        </div>
      </section>

      <section className="container pb-20">
        <LeadForm source="service-partial-load" title="Заявка на сборные грузы (LTL)" />
      </section>
    </>
  );
}
