import Link from "next/link";

import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="border-t bg-slate-950 py-12 text-slate-200">
      <div className="container grid gap-8 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold">{siteConfig.company.legalName}</h3>
          <p className="mt-2 text-sm text-slate-400">ИНН: {siteConfig.company.inn}</p>
          <p className="text-sm text-slate-400">ОГРН: {siteConfig.company.ogrn}</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold">Контакты</h3>
          <p className="mt-2 text-sm text-slate-400">{siteConfig.company.address}</p>
          <p className="text-sm text-slate-400">{siteConfig.company.phone}</p>
          <p className="text-sm text-slate-400">{siteConfig.company.email}</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold">Документы</h3>
          <div className="mt-2 grid gap-2 text-sm text-slate-300">
            <Link href="/privacy-policy" className="hover:text-white">
              Политика обработки персональных данных
            </Link>
            <Link href="/personal-data-consent" className="hover:text-white">
              Согласие на обработку персональных данных
            </Link>
          </div>
          <h3 className="mt-5 text-lg font-semibold">Разделы</h3>
          <div className="mt-2 grid gap-2 text-sm text-slate-300">
            <Link href="/routes" className="hover:text-white">
              Популярные направления
            </Link>
            <Link href="/regions" className="hover:text-white">
              Перевозки по регионам
            </Link>
            <Link href="/cargo" className="hover:text-white">
              Перевозки по типам грузов
            </Link>
            <Link href="/blog" className="hover:text-white">
              Блог о логистике
            </Link>
          </div>
          <h3 className="mt-5 text-lg font-semibold">Вакансии</h3>
          <div className="mt-2 grid gap-2 text-sm text-slate-300">
            {siteConfig.careerLinks.map((item) => (
              <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
