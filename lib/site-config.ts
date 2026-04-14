export const siteConfig = {
  name: "ГК Петрополь",
  domain: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Грузоперевозки по России и СНГ для бизнеса: FTL, LTL, рефрижераторные и мультимодальные перевозки.",
  company: {
    legalName: "ООО \"ГК Петрополь\"",
    inn: "7806590492",
    ogrn: "1217800132857",
    phone: "+7 (969) 222-43-33",
    email: "marketing@gkpetropol.ru",
    address: "г. Санкт-Петербург, аллея Евгения Шварца, д. 8, корп. 1",
    workHours: "Пн-Пт: 08:00 - 20:00, Сб-Вс: 10:00 - 18:00"
  },
  social: {
    telegram: "https://t.me/petropol",
    whatsapp: "https://wa.me/79000000000"
  },
  careerLinks: [
    { label: "HH.ru", href: "https://spb.hh.ru/employer/12402660" },
    { label: "Dream Job", href: "https://dreamjob.ru/employers/6210878?ysclid=mnx90qigk483710629" }
  ]
} as const;

export const mainNav = [
  { href: "/", label: "Главная" },
  { href: "/about", label: "О компании" },
  { href: "/services", label: "Услуги" },
  { href: "/cases", label: "Кейсы" },
  { href: "/reviews", label: "Отзывы" },
  { href: "/faq", label: "FAQ" },
  { href: "/contacts", label: "Контакты" }
] as const;

export const adminNav = [
  { href: "/admin/leads", label: "Заявки" },
  { href: "/admin/services", label: "Услуги" },
  { href: "/admin/cases", label: "Кейсы" },
  { href: "/admin/reviews", label: "Отзывы" },
  { href: "/admin/faq", label: "FAQ" },
  { href: "/admin/pages", label: "Страницы" },
  { href: "/admin/seo", label: "SEO" },
  { href: "/admin/users", label: "Пользователи" },
  { href: "/admin/settings", label: "Настройки" }
] as const;
