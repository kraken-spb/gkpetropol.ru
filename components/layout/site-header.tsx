import Image from "next/image";
import Link from "next/link";

import { MobileMenu } from "@/components/layout/mobile-menu";
import { Button } from "@/components/ui/button";
import { mainNav, siteConfig } from "@/lib/site-config";
import { getCurrentClientSession } from "@/server/auth/get-client-session";

export async function SiteHeader() {
  const clientSession = await getCurrentClientSession();

  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
      <div className="container flex min-h-16 items-center justify-between gap-4">
        <Link href="/" className="flex flex-none items-center gap-3">
          <span className="relative h-12 w-24 overflow-hidden rounded-lg bg-white sm:h-14 sm:w-28">
            <Image
              src="/images/brand/gk-petropol-logo.jpg"
              alt="ГК Петрополь"
              fill
              priority
              quality={90}
              className="object-contain object-center"
              sizes="(max-width: 640px) 96px, 112px"
            />
          </span>
          <span className="hidden leading-tight lg:block">
            <span className="block text-[10px] uppercase tracking-[0.16em] text-slate-500">Логистическая компания</span>
            <span className="block text-base font-semibold text-slate-900">{siteConfig.name}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm md:flex">
          {mainNav.map((item) => (
            <Link key={item.href} href={item.href} className="text-slate-700 transition hover:text-slate-900">
              {item.label}
            </Link>
          ))}
          <div className="group relative">
            <button type="button" className="text-slate-700 transition hover:text-slate-900" aria-haspopup="menu">
              Вакансии
            </button>
            <div className="invisible absolute left-0 top-full z-50 mt-2 w-56 translate-y-1 rounded-lg border border-slate-200 bg-white p-2 opacity-0 shadow-lg transition duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              {siteConfig.careerLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-md px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-50 hover:text-slate-900"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <MobileMenu navItems={mainNav} careerLinks={siteConfig.careerLinks} />
          <a href={`tel:${siteConfig.company.phone.replace(/\D/g, "")}`} className="hidden text-sm text-slate-700 sm:block">
            {siteConfig.company.phone}
          </a>
          <Button asChild size="sm" variant="outline">
            <Link href={clientSession ? "/cabinet" : "/cabinet/login"}>{clientSession ? "Кабинет" : "Войти"}</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="#lead-form">Оставить заявку</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
