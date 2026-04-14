import Link from "next/link";

import { LeadForm } from "@/components/forms/lead-form";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildMetadata } from "@/lib/metadata";

const reasons = [
  {
    title: "Контроль температуры 24/7",
    text: "Температурный режим фиксируется и контролируется на протяжении всей перевозки."
  },
  {
    title: "Подтвержденная сохранность груза",
    text: "Предоставляем регламенты контроля и отчетность по рейсу."
  },
  {
    title: "Прозрачность перевозки",
    text: "Вы получаете своевременное информирование о статусе доставки."
  },
  {
    title: "Надежное оборудование",
    text: "Используем проверенный транспорт с исправными холодильными установками."
  }
];

const fitCases = ["Продуктов питания", "Фармацевтики", "Химической продукции", "Любых грузов с температурными требованиями"];

export const metadata = buildMetadata({
  title: "Рефрижераторные перевозки",
  description: "Стабильный температурный режим от погрузки до выгрузки. Подберем транспорт и обеспечим контроль температуры на всем маршруте.",
  path: "/services/refrigerated"
});

export default function RefrigeratedServicePage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/services", label: "Услуги" }, { href: "/services/refrigerated", label: "Рефрижераторные перевозки" }]} />

      <section className="container py-10 md:py-14">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Рефрижераторные перевозки</h1>
        <p className="mt-3 max-w-3xl text-lg text-slate-700">Стабильный температурный режим — от погрузки до выгрузки.</p>
      </section>

      <section className="container pb-10">
        <Card className="border-slate-200">
          <CardContent className="pt-6">
            <p className="text-slate-700">
              Перевозка продукции, чувствительной к температуре, требует не просто транспорта, а жесткого контроля на каждом этапе.
              Мы обеспечиваем сохранность груза за счет соблюдения заданного температурного режима на всем маршруте.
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
          <h2 className="text-2xl font-bold tracking-tight">Идеально подходит для:</h2>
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
            Ваш груз доставляется в нужном температурном режиме и в срок, без рисков порчи и потери качества.
          </p>
          <p className="mt-3 text-slate-700">Оставьте заявку — рассчитаем перевозку и подберем оптимальный температурный режим под ваш груз.</p>
          <Button asChild className="mt-5">
            <Link href="#lead-form">Оставить заявку</Link>
          </Button>
        </div>
      </section>

      <section className="container pb-20">
        <LeadForm source="service-refrigerated" title="Заявка на рефрижераторные перевозки" />
      </section>
    </>
  );
}
