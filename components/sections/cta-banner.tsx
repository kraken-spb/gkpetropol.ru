import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <section className="py-16">
      <div className="container">
        <div className="relative overflow-hidden rounded-2xl border border-cyan-200/40 bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-900 p-8 text-white md:p-12">
          <Image
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80"
            alt="Логистический терминал"
            fill
            className="object-cover opacity-20"
            sizes="(max-width: 768px) 100vw, 1200px"
          />
          <div className="relative z-10">
            <p className="text-sm uppercase tracking-widest text-cyan-200">Скорость + контроль</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">Получите расчет перевозки за 30 минут</h2>
            <p className="mt-3 max-w-2xl text-slate-100">
              Закрепим менеджера, предложим оптимальный маршрут и прозрачный тариф под вашу задачу.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="secondary">
                <Link href="#lead-form">Оставить заявку</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contacts" className="border-white/70 bg-white text-slate-900 hover:bg-cyan-50">
                  Связаться с менеджером
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
