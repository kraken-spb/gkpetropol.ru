import type { Metadata } from "next";
import Script from "next/script";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/lib/site-config";

import "./globals.css";

export const metadata: Metadata = {
  title: `${siteConfig.name} - грузоперевозки по России и СНГ`,
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.domain)
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const yandexMetrikaId = process.env.YANDEX_METRIKA_ID;
  const ga4Id = process.env.NEXT_PUBLIC_GA4_ID;

  return (
    <html lang="ru">
      <body className="min-h-screen bg-white text-slate-900">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />

        {ga4Id ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${ga4Id}');`}
            </Script>
          </>
        ) : null}

        {yandexMetrikaId ? (
          <Script id="ym" strategy="afterInteractive">
            {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym"); ym(${yandexMetrikaId}, "init", {clickmap:true, trackLinks:true, accurateTrackBounce:true});`}
            </Script>
          ) : null}
      </body>
    </html>
  );
}
