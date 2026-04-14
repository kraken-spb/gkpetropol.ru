import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="container py-24 text-center">
      <p className="text-sm uppercase tracking-wider text-cyan-700">404</p>
      <h1 className="mt-2 text-4xl font-bold">Страница не найдена</h1>
      <p className="mx-auto mt-3 max-w-xl text-slate-600">Проверьте адрес или перейдите на главную страницу.</p>
      <Button asChild className="mt-6">
        <Link href="/">На главную</Link>
      </Button>
    </section>
  );
}
