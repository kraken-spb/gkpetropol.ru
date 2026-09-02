import { fileURLToPath } from "node:url";

import { PrismaClient } from "@prisma/client";

const legacyFaqQuestions = [
  "Сколько времени занимает расчет ставки?",
  "Работаете ли вы по договору и с НДС?",
  "Можно ли отслеживать рейс?"
];

const faqItems = [
  {
    id: "faq-rate-calculation",
    question: "За сколько времени вы рассчитываете перевозку?",
    answer:
      "Предварительный расчет по стандартному маршруту готовим в течение 15 минут в рабочее время. Для сложных маршрутов, температурных режимов или мультимодальных схем уточняем детали и возвращаемся с оптимальным вариантом.",
    sortOrder: 10,
    isPublished: true
  },
  {
    id: "faq-ftl-ltl-difference",
    question: "Чем отличается FTL от LTL?",
    answer:
      "FTL — это выделенный автомобиль под ваш груз и график. LTL — сборная перевозка, когда вы оплачиваете только место, которое занимает груз. Если важны скорость и полный контроль, чаще выбирают FTL. Если нужно снизить стоимость небольшой партии, подходит LTL.",
    sortOrder: 20,
    isPublished: true
  },
  {
    id: "faq-documents-vat",
    question: "Работаете ли вы по договору и с НДС?",
    answer:
      'Да, работаем официально с юридическими лицами, заключаем договор и предоставляем закрывающие документы. Реквизиты ООО "ГК Петрополь" указаны в разделе контактов.',
    sortOrder: 30,
    isPublished: true
  },
  {
    id: "faq-cargo-tracking",
    question: "Можно ли отслеживать груз в пути?",
    answer:
      "Да. Мы фиксируем контрольные точки маршрута и информируем клиента о статусе перевозки: подача транспорта, погрузка, движение по маршруту, прибытие и выгрузка.",
    sortOrder: 40,
    isPublished: true
  },
  {
    id: "faq-temperature-control",
    question: "Как контролируется температурный режим?",
    answer:
      "Для рефрижераторных перевозок заранее согласуем температурный диапазон, подбираем транспорт с исправной холодильной установкой и контролируем соблюдение режима на протяжении рейса.",
    sortOrder: 50,
    isPublished: true
  },
  {
    id: "faq-geography",
    question: "По каким направлениям вы работаете?",
    answer:
      "Организуем перевозки по России и международным направлениям. Часто работаем с маршрутами из Санкт-Петербурга и Москвы в крупные региональные центры, а также строим мультимодальные цепочки.",
    sortOrder: 60,
    isPublished: true
  },
  {
    id: "faq-urgent-delivery",
    question: "Можно ли организовать срочную перевозку?",
    answer:
      "Да, если по маршруту есть доступный транспорт и понятное окно погрузки. Для срочных задач обычно предлагаем FTL, потому что груз идет напрямую без консолидации и лишних остановок.",
    sortOrder: 70,
    isPublished: true
  },
  {
    id: "faq-request-data",
    question: "Какие данные нужны для расчета?",
    answer:
      "Для точного расчета нужны маршрут, тип груза, вес, объем, габариты, требования к температуре или погрузке, желаемые сроки и контактные данные для связи.",
    sortOrder: 80,
    isPublished: true
  }
];

const caseItems = [
  {
    slug: "spb-kazan-equipment",
    title: "Оборудование Санкт-Петербург — Казань",
    description:
      "Для производственной компании организовали FTL-перевозку оборудования с фиксированным окном подачи транспорта и контролем погрузки.",
    route: "Санкт-Петербург — Казань",
    cargoType: "Промышленное оборудование",
    result: "Сократили срок доставки на 18% и исключили простой на погрузке.",
    image: "/images/cases/equipment-spb-kazan.png",
    isPublished: true
  },
  {
    slug: "moscow-samara-refrigerated",
    title: "Температурная доставка Москва — Самара",
    description:
      "Подобрали рефрижераторный транспорт для продукции с температурными требованиями и согласовали контрольные точки рейса.",
    route: "Москва — Самара",
    cargoType: "Температурный груз",
    result:
      "Сохранили температурный режим на всем маршруте и доставили груз в согласованное окно.",
    image: "/images/cases/refrigerated-msk-samara.png",
    isPublished: true
  },
  {
    slug: "spb-moscow-ltl-retail",
    title: "Сборная поставка для торговой сети",
    description:
      "Объединили небольшие партии груза по направлению Санкт-Петербург — Москва и выстроили регулярный график отправок.",
    route: "Санкт-Петербург — Москва",
    cargoType: "Паллетированный груз",
    result: "Снизили стоимость логистики на 32% без потери контроля по срокам.",
    image: "/images/services/partial-load.png",
    isPublished: true
  },
  {
    slug: "multimodal-import-chain",
    title: "Мультимодальная цепочка для импортной партии",
    description:
      "Собрали маршрут из нескольких видов транспорта, чтобы снизить стоимость на длинном плече и сохранить управляемость поставки.",
    route: "Порт — склад временного хранения — распределительный центр",
    cargoType: "Импортная партия в контейнере",
    result:
      "Согласовали единую цепочку поставки и сократили ручную координацию для клиента.",
    image: "/images/services/multimodal.png",
    isPublished: true
  }
];

export async function seedFaqAndCases(prisma: PrismaClient) {
  await prisma.fAQ.deleteMany({
    where: {
      question: {
        in: legacyFaqQuestions
      }
    }
  });

  for (const item of faqItems) {
    const existing = await prisma.fAQ.findUnique({ where: { id: item.id } });

    if (!existing) {
      await prisma.fAQ.create({ data: item });
    }
  }

  for (const item of caseItems) {
    const existing = await prisma.case.findUnique({
      where: { slug: item.slug }
    });

    if (!existing) {
      await prisma.case.create({ data: item });
      continue;
    }

    if (
      existing.image === "/cases/equipment.jpg" ||
      existing.description ===
        "Организовали доставку 24 тонн оборудования в сжатые сроки."
    ) {
      await prisma.case.update({
        where: { slug: item.slug },
        data: item
      });
    }
  }
}

async function main() {
  const prisma = new PrismaClient();

  try {
    await seedFaqAndCases(prisma);
    console.log("FAQ and cases seed completed.");
  } finally {
    await prisma.$disconnect();
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
