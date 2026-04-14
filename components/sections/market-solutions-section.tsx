"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Boxes, Factory, Globe2, Landmark, PackageSearch, PanelsTopLeft, Ship, Store, Truck, Warehouse } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type SegmentId = "import-export" | "manufacturing" | "retail";
type SolutionIcon = "globe" | "ship" | "landmark" | "factory" | "store" | "warehouse" | "truck" | "boxes" | "package" | "panel";

type SegmentSolution = {
  title: string;
  description: string;
  icon: SolutionIcon;
};

type Segment = {
  id: SegmentId;
  label: string;
  title: string;
  subtitle: string;
  solutions: SegmentSolution[];
};

const iconMap: Record<SolutionIcon, LucideIcon> = {
  globe: Globe2,
  ship: Ship,
  landmark: Landmark,
  factory: Factory,
  store: Store,
  warehouse: Warehouse,
  truck: Truck,
  boxes: Boxes,
  package: PackageSearch,
  panel: PanelsTopLeft
};

const segments: Segment[] = [
  {
    id: "import-export",
    label: "Импортерам и экспортерам",
    title: "Международные поставки под контроль сроков и рисков",
    subtitle: "Доставка малых и крупных партий в Россию и за рубеж с единым управлением всей цепочкой.",
    solutions: [
      {
        title: "Турция и Европа",
        description: "Поставки из Турции, Германии, Польши, Италии и других стран Европы в РФ и в обратном направлении.",
        icon: "globe"
      },
      {
        title: "Китай и Азия",
        description: "Доставка грузов из Китая, Индии, Юго-Восточной Азии с прогнозируемыми сроками и прозрачной стоимостью.",
        icon: "ship"
      },
      {
        title: "Ближний Восток",
        description: "Перевозки из ОАЭ, Катара, Египта и соседних стран для регулярного и проектного импорта.",
        icon: "landmark"
      },
      {
        title: "Страны ЕАЭС и ближнее зарубежье",
        description: "Маршруты в Казахстан, Беларусь, Армению, Кыргызстан, Грузию, Азербайджан, Узбекистан и другие направления.",
        icon: "truck"
      }
    ]
  },
  {
    id: "manufacturing",
    label: "Производителям",
    title: "Логистика производства: от сырья до полки",
    subtitle: "Выстраиваем поставки под производственный цикл, чтобы не останавливать выпуск и отгрузки.",
    solutions: [
      {
        title: "Развоз по точкам и филиалам",
        description: "Доставка готовой продукции по регионам с регулярным графиком и контролем SLA на каждом рейсе.",
        icon: "factory"
      },
      {
        title: "Отправка в торговые сети",
        description: "Поставка в РЦ и магазины торговых сетей: соблюдение окон приемки, сопровождение документов, возвраты.",
        icon: "store"
      },
      {
        title: "Складские услуги",
        description: "Ответственное хранение, комплектация, маркировка и подготовка партий к отгрузке без лишних операций.",
        icon: "warehouse"
      },
      {
        title: "Управление регулярными маршрутами",
        description: "Фиксируем график, точки контроля и KPI по срокам, чтобы логистика работала как стабильный процесс.",
        icon: "panel"
      }
    ]
  },
  {
    id: "retail",
    label: "Ритейлу и e-commerce",
    title: "Поставки для сетей, маркетплейсов и интернет-магазинов",
    subtitle: "Закрываем как регулярные отгрузки, так и быстрые пополнения остатков в сезоны пикового спроса.",
    solutions: [
      {
        title: "Поставки на маркетплейсы",
        description: "Отправка партий на склады маркетплейсов с учетом требований по упаковке, маркировке и документам.",
        icon: "package"
      },
      {
        title: "Межскладская логистика",
        description: "Перемещение товара между РЦ, складами и дарксторами для балансировки остатков по регионам.",
        icon: "boxes"
      },
      {
        title: "Пополнение торговых точек",
        description: "Регулярные поставки в магазины и ПВЗ с понятным графиком и быстрой реакцией на изменения спроса.",
        icon: "truck"
      },
      {
        title: "Кросс-докинг и консолидация",
        description: "Объединяем партии и сокращаем время на промежуточные операции, чтобы ускорить оборот товара.",
        icon: "warehouse"
      }
    ]
  }
];

export function MarketSolutionsSection() {
  const [activeId, setActiveId] = useState<SegmentId>("import-export");
  const activeSegment = useMemo(() => segments.find((item) => item.id === activeId) ?? segments[0], [activeId]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {segments.map((segment) => (
          <button
            key={segment.id}
            type="button"
            onClick={() => setActiveId(segment.id)}
            className={cn(
              "rounded-md border px-4 py-2 text-sm font-medium transition",
              activeId === segment.id
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50"
            )}
          >
            {segment.label}
          </button>
        ))}
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-cyan-50/70 p-6 md:p-8">
        <div className="pointer-events-none absolute -right-24 -top-24 h-60 w-60 rounded-full bg-cyan-200/35 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-slate-200/35 blur-3xl" />

        <div className="relative z-10">
          <h3 className="text-2xl font-semibold tracking-tight text-slate-900">{activeSegment.title}</h3>
          <p className="mt-3 max-w-3xl text-slate-600">{activeSegment.subtitle}</p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {activeSegment.solutions.map((solution) => {
              const Icon = iconMap[solution.icon];
              return (
                <Card key={solution.title} className="border-slate-200 bg-white/90 shadow-sm">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="rounded-lg border border-slate-200 bg-slate-50 p-2">
                        <Icon className="h-5 w-5 text-slate-700" />
                      </div>
                      <div>
                        <h4 className="text-lg font-medium text-slate-900">{solution.title}</h4>
                        <p className="mt-2 text-sm text-slate-600">{solution.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="#lead-form">Обсудить задачу</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contacts">Связаться с менеджером</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
