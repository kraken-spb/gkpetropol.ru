import Image from "next/image";
import Link from "next/link";

import { CallbackForm } from "@/components/forms/callback-form";
import { LeadForm } from "@/components/forms/lead-form";
import { CtaBanner } from "@/components/sections/cta-banner";
import { MarketSolutionsSection } from "@/components/sections/market-solutions-section";
import { SectionShell } from "@/components/sections/section-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { advantages, geography, processSteps, transportTypes } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";
import { getPublicHomepageData } from "@/server/public-data";

export const metadata = buildMetadata({
  title: "Грузоперевозки для бизнеса",
  description: "Профессиональная логистика для B2B: FTL, LTL, рефрижераторные и мультимодальные перевозки.",
  path: "/"
});

const fallbackServices = [
  { slug: "freight", title: "Полные перевозки", shortDescription: "Выделенный транспорт под рейс." },
  { slug: "partial-load", title: "Сборные грузы", shortDescription: "Экономичная доставка малых партий." },
  { slug: "refrigerated", title: "Рефрижератор", shortDescription: "Температурные перевозки с контролем." },
  { slug: "multimodal", title: "Мультимодальные решения", shortDescription: "Оптимизация цены и сроков." }
];

const serviceImages: Record<string, string> = {
  freight: "/images/services/freight.png",
  "partial-load": "/images/services/partial-load.png",
  refrigerated: "/images/services/refrigerated.png",
  multimodal: "/images/services/multimodal.png"
};

const heroStats = [
  { label: "лет в логистике", value: "12+" },
  { label: "рейсов в месяц", value: "500+" },
  { label: "регионов покрытия", value: "70" }
];

const fallbackCases = [
  {
    title: "Оборудование Санкт-Петербург — Казань",
    route: "Санкт-Петербург → Казань",
    result: "Сократили срок на 18% без простоев",
    image: "/images/cases/equipment-spb-kazan.png"
  },
  {
    title: "Температурная доставка Москва — Самара",
    route: "Москва → Самара",
    result: "100% соблюдение температурного режима",
    image: "/images/cases/refrigerated-msk-samara.png"
  }
];

export default async function HomePage() {
  const data = await getPublicHomepageData();
  const services = data.services.length
    ? data.services.map((item) => ({ slug: item.slug, title: item.title, shortDescription: item.shortDescription }))
    : fallbackServices;

  const databaseCases = data.cases.slice(0, 2).map((item, index) => ({
    title: item.title,
    route: item.route,
    result: item.result,
    image: fallbackCases[index % fallbackCases.length].image
  }));

  const cases = databaseCases.length ? [...databaseCases, ...fallbackCases.slice(databaseCases.length, 2)] : fallbackCases;

  return (
    <>
      <section className="hero-surface relative overflow-hidden border-b py-16 text-white md:py-24">
        <div className="absolute inset-0">
          <video
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/videos/hero-poster.jpg"
          >
            <source src="/videos/hero.webm" type="video/webm" />
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-slate-950/60" />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-900/70 to-cyan-950/55" />
        </div>
        <div className="container relative z-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Badge variant="secondary" className="mb-4 border-cyan-200/30 bg-cyan-100 text-cyan-900">
              B2B логистика по России и СНГ
            </Badge>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">Перевозки грузов под контроль сроков, рисков и стоимости</h1>
            <p className="mt-5 max-w-2xl text-lg text-slate-200">
              Проектируем маршрут, подбираем транспорт и сопровождаем рейс до выгрузки. Один договор, единый менеджер и прозрачный SLA.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="#lead-form">Запросить расчет</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/services" className="border-white/70 bg-white text-slate-900 hover:bg-cyan-50">
                  Посмотреть услуги
                </Link>
              </Button>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {heroStats.map((item) => (
                <div key={item.label} className="glass-panel rounded-xl px-4 py-3">
                  <p className="text-2xl font-bold text-cyan-200">{item.value}</p>
                  <p className="text-xs uppercase tracking-wider text-slate-200">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="image-tint relative h-60 overflow-hidden rounded-2xl border border-white/15 md:h-72">
              <Image
                src="/images/hero/hero-logistics-center.jpg"
                alt="Логистический терминал"
                fill
                className="object-cover object-[70%_center]"
                sizes="(max-width: 1024px) 100vw, 48vw"
              />
              <div className="relative z-10 flex h-full items-end p-5">
                <p className="max-w-sm text-sm text-slate-100">Контроль поставок в режиме одного окна: от загрузки до подтвержденной выгрузки.</p>
              </div>
            </div>
            <CallbackForm />
          </div>
        </div>
      </section>

      <SectionShell
        id="services"
        eyebrow="Услуги"
        title="Логистические решения под разные типы грузов"
        description="Собрали услуги в понятную систему: быстро выбрать формат и сразу запросить расчет."
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <Card key={service.slug} className="h-full overflow-hidden border-slate-200 bg-white/95 shadow-lg shadow-slate-900/5">
              <div className="image-tint relative aspect-[3/2] overflow-hidden">
                <Image
                  src={serviceImages[service.slug] ?? serviceImages.freight}
                  alt={service.title}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-slate-900/5 to-transparent" />
              </div>
              <CardHeader>
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600">{service.shortDescription}</p>
                <Link href={`/services/${service.slug}`} className="mt-4 inline-flex text-sm font-medium text-cyan-700 hover:underline">
                  Подробнее
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        id="segments"
        eyebrow="Сегменты"
        title="Дополнительные решения под формат вашего бизнеса"
        description="Сценарии доставки и сервисы для импорта, производства, ритейла и e-commerce."
      >
        <MarketSolutionsSection />
      </SectionShell>

      <SectionShell id="advantages" eyebrow="Преимущества" title="Почему с нами удобно логистам и закупкам">
        <div className="grid gap-4 md:grid-cols-2">
          {advantages.map((item) => (
            <Card key={item.title} className="border-slate-200 bg-white/95">
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600">{item.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionShell>

      <SectionShell id="cases" eyebrow="Кейсы" title="Реальные перевозки и конкретный результат">
        <div className="grid gap-5 md:grid-cols-2">
          {cases.map((item) => (
            <article key={item.title} className="relative overflow-hidden rounded-2xl border border-slate-200">
              <div className="image-tint relative h-60 md:h-72">
                <Image src={item.image} alt={item.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
                <div className="relative z-10 flex h-full flex-col justify-end gap-2 p-6 text-white">
                  <h3 className="text-xl font-semibold leading-tight">{item.title}</h3>
                  <p className="text-sm text-slate-100">{item.route}</p>
                  <p className="text-sm font-medium text-cyan-200">{item.result}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </SectionShell>

      <SectionShell id="process" eyebrow="Процесс" title="Как мы работаем">
        <div className="grid gap-4 md:grid-cols-4">
          {processSteps.map((step, index) => (
            <Card key={step.title} className="border-slate-200 bg-white/95">
              <CardHeader>
                <p className="text-sm font-semibold text-cyan-700">Шаг {index + 1}</p>
                <CardTitle>{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600">{step.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionShell>

      <SectionShell id="geography" eyebrow="География" title="Ключевые направления">
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
          <Image
            src="/images/geography-network.svg"
            alt="Схема ключевых направлений и логистических узлов"
            fill
            className="object-cover opacity-80"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-white/70 via-white/45 to-cyan-50/40" />
          <div className="relative z-10 flex flex-wrap gap-2">
            {geography.map((city) => (
              <Badge key={city} variant="outline" className="rounded-md border-cyan-200/70 bg-white/90 px-3 py-1 text-sm text-slate-700 shadow-sm">
                {city}
              </Badge>
            ))}
          </div>
          <Link href="/routes" className="relative z-10 mt-5 inline-flex text-sm font-semibold text-cyan-700 hover:underline">
            Смотреть популярные маршруты
          </Link>
        </div>
      </SectionShell>

      <SectionShell id="transport" eyebrow="Транспорт" title="Типы доступного транспорта">
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {transportTypes.map((type) => (
            <div key={type} className="rounded-lg border border-slate-200 bg-white/95 px-4 py-3 text-sm font-medium text-slate-700 shadow-sm">
              {type}
            </div>
          ))}
        </div>
      </SectionShell>

      <CtaBanner />


      <section className="pb-20">
        <div className="container">
          <LeadForm source="homepage-main-form" title="Получить расчет перевозки" />
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: siteConfig.company.legalName,
            telephone: siteConfig.company.phone,
            email: siteConfig.company.email,
            address: {
              "@type": "PostalAddress",
              streetAddress: siteConfig.company.address,
              addressCountry: "RU"
            }
          })
        }}
      />
    </>
  );
}

