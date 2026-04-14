import { randomBytes, scryptSync } from "node:crypto";

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

async function main() {
  const adminEmail = process.env.ADMIN_DEFAULT_EMAIL ?? "admin@petropol.ru";
  const adminPassword = process.env.ADMIN_DEFAULT_PASSWORD ?? "ChangeMe123!";
  const clientEmail = process.env.CLIENT_DEFAULT_EMAIL ?? "client@petropol.ru";
  const clientPassword = process.env.CLIENT_DEFAULT_PASSWORD ?? "Client123!";

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: { passwordHash: hashPassword(adminPassword), role: "OWNER" },
    create: { email: adminEmail, passwordHash: hashPassword(adminPassword), role: "OWNER" }
  });

  await prisma.clientUser.upsert({
    where: { email: clientEmail },
    update: { passwordHash: hashPassword(clientPassword), name: "Клиент" },
    create: { email: clientEmail, passwordHash: hashPassword(clientPassword), name: "Клиент" }
  });

  const services = [
    {
      slug: "freight",
      title: "Полные грузоперевозки (FTL)",
      shortDescription: "Выделенный транспорт под ваш маршрут.",
      fullDescription: "Подбираем оптимальный тип транспорта, фиксируем SLA и сопровождаем рейс от погрузки до выгрузки.",
      isPublished: true
    },
    {
      slug: "partial-load",
      title: "Сборные грузы (LTL)",
      shortDescription: "Экономичная перевозка небольших партий.",
      fullDescription: "Консолидируем отправки, контролируем сроки и прозрачность тарифа для регулярных и разовых поставок.",
      isPublished: true
    },
    {
      slug: "refrigerated",
      title: "Рефрижераторные перевозки",
      shortDescription: "Температурный контроль по всей цепочке.",
      fullDescription: "Обеспечиваем перевозку скоропортящихся и фармацевтических грузов с онлайн-контролем температурных режимов.",
      isPublished: true
    },
    {
      slug: "multimodal",
      title: "Мультимодальная логистика",
      shortDescription: "Комбинируем авто, ж/д и морские линии.",
      fullDescription: "Проектируем комбинированные маршруты под стоимость, срок и специфику груза.",
      isPublished: true
    }
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      create: { ...service, seoTitle: service.title, seoDescription: service.shortDescription },
      update: { ...service, seoTitle: service.title, seoDescription: service.shortDescription }
    });
  }

  await prisma.fAQ.deleteMany();
  await prisma.fAQ.createMany({
    data: [
      { question: "Сколько времени занимает расчет ставки?", answer: "Базовый расчет отправляем в течение 30 минут в рабочее время.", sortOrder: 10, isPublished: true },
      { question: "Работаете ли вы по договору и с НДС?", answer: "Да, работаем официально, предоставляем закрывающие документы.", sortOrder: 20, isPublished: true },
      { question: "Можно ли отслеживать рейс?", answer: "Да, предоставляем статус рейса и контрольные точки по согласованному регламенту.", sortOrder: 30, isPublished: true }
    ]
  });

  await prisma.review.deleteMany();
  await prisma.review.createMany({
    data: [
      {
        authorName: "Иван М.",
        companyName: "ООО СеверТрейд",
        text: "Перевозки по Северо-Западу закрывают стабильно, без срывов по срокам.",
        rating: 5,
        isPublished: true
      },
      {
        authorName: "Ольга К.",
        companyName: "ТК Линия",
        text: "Отдельно отмечу понятную коммуникацию и оперативный расчет по нестандартным маршрутам.",
        rating: 5,
        isPublished: true
      }
    ]
  });

  await prisma.case.deleteMany();
  await prisma.case.createMany({
    data: [
      {
        slug: "spb-kazan-equipment",
        title: "Перевозка промышленного оборудования Санкт-Петербург — Казань",
        description: "Организовали доставку 24 тонн оборудования в сжатые сроки.",
        route: "Санкт-Петербург -> Казань",
        cargoType: "Промышленное оборудование",
        result: "Срок сокращен на 18%, без простоев на погрузке.",
        image: "/cases/equipment.jpg",
        isPublished: true
      }
    ]
  });

  await prisma.page.upsert({
    where: { slug: "privacy-policy" },
    create: {
      slug: "privacy-policy",
      title: "Политика обработки персональных данных",
      content: "Шаблон политики. Перед публикацией согласуйте документ с юристом.",
      isPublished: true,
      seoTitle: "Политика обработки персональных данных",
      seoDescription: "Правила обработки и защиты персональных данных."
    },
    update: {
      title: "Политика обработки персональных данных",
      content: "Шаблон политики. Перед публикацией согласуйте документ с юристом.",
      isPublished: true,
      seoTitle: "Политика обработки персональных данных",
      seoDescription: "Правила обработки и защиты персональных данных."
    }
  });

  await prisma.page.upsert({
    where: { slug: "personal-data-consent" },
    create: {
      slug: "personal-data-consent",
      title: "Согласие на обработку персональных данных",
      content: "Шаблон согласия. Перед публикацией согласуйте документ с юристом.",
      isPublished: true,
      seoTitle: "Согласие на обработку персональных данных",
      seoDescription: "Форма согласия субъекта персональных данных."
    },
    update: {
      title: "Согласие на обработку персональных данных",
      content: "Шаблон согласия. Перед публикацией согласуйте документ с юристом.",
      isPublished: true,
      seoTitle: "Согласие на обработку персональных данных",
      seoDescription: "Форма согласия субъекта персональных данных."
    }
  });

  const siteSettings = [
    { key: "company_legal_name", value: "ООО \"ГК Петрополь\"" },
    { key: "company_inn", value: "7806590492" },
    { key: "company_ogrn", value: "1217800132857" },
    { key: "contact_phone", value: "+7 (969) 222-43-33" },
    { key: "contact_email", value: "marketing@gkpetropol.ru" },
    { key: "contact_address", value: "г. Санкт-Петербург, аллея Евгения Шварца, д. 8, корп. 1" },
    { key: "contact_work_hours", value: "Пн-Пт: 08:00 - 20:00, Сб-Вс: 10:00 - 18:00" }
  ];

  for (const setting of siteSettings) {
    await prisma.siteSetting.upsert({
      where: { key: setting.key },
      create: setting,
      update: { value: setting.value }
    });
  }

  console.log("Seed completed.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
