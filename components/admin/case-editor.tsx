"use client";

import { useMemo, useState } from "react";
import type { Case } from "@prisma/client";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type CaseEditorProps = { items: Case[] };

type CaseFormState = {
  id?: string;
  slug: string;
  title: string;
  description: string;
  route: string;
  cargoType: string;
  result: string;
  image: string;
  isPublished: boolean;
};

const initialForm: CaseFormState = {
  slug: "",
  title: "",
  description: "",
  route: "",
  cargoType: "",
  result: "",
  image: "",
  isPublished: false
};

function mapCaseToForm(item: Case): CaseFormState {
  return {
    id: item.id,
    slug: item.slug,
    title: item.title,
    description: item.description,
    route: item.route,
    cargoType: item.cargoType,
    result: item.result,
    image: item.image ?? "",
    isPublished: item.isPublished
  };
}

export function CaseEditor({ items }: CaseEditorProps) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [form, setForm] = useState<CaseFormState>(initialForm);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedCase = useMemo(
    () => items.find((item) => item.id === selectedId) ?? null,
    [items, selectedId]
  );

  const onSelectCase = (item: Case) => {
    setSelectedId(item.id);
    setForm(mapCaseToForm(item));
    setMessage("");
  };

  const onCreateNew = () => {
    setSelectedId(null);
    setForm(initialForm);
    setMessage("");
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    const response = await fetch("/api/admin/cases", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    if (!response.ok) {
      const payload = await response
        .json()
        .catch(() => ({ message: "Ошибка сохранения" }));
      setMessage(payload.message ?? "Ошибка сохранения");
      return;
    }

    setMessage("Сохранено. Список обновлен.");
    router.refresh();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <form
        className="grid gap-3 rounded-lg border bg-white p-4"
        onSubmit={onSubmit}
      >
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold">
            {selectedCase ? "Редактировать кейс" : "Новый кейс"}
          </h3>
          {selectedCase ? (
            <Button type="button" variant="outline" onClick={onCreateNew}>
              Создать новый
            </Button>
          ) : null}
        </div>
        <div>
          <Label htmlFor="case-slug">Slug</Label>
          <Input
            id="case-slug"
            value={form.slug}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, slug: e.target.value }))
            }
          />
        </div>
        <div>
          <Label htmlFor="case-title">Заголовок</Label>
          <Input
            id="case-title"
            value={form.title}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, title: e.target.value }))
            }
          />
        </div>
        <div>
          <Label htmlFor="case-route">Маршрут</Label>
          <Input
            id="case-route"
            value={form.route}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, route: e.target.value }))
            }
          />
        </div>
        <div>
          <Label htmlFor="case-cargo-type">Тип груза</Label>
          <Input
            id="case-cargo-type"
            value={form.cargoType}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, cargoType: e.target.value }))
            }
          />
        </div>
        <div>
          <Label htmlFor="case-description">Описание</Label>
          <Textarea
            id="case-description"
            value={form.description}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, description: e.target.value }))
            }
          />
        </div>
        <div>
          <Label htmlFor="case-result">Результат</Label>
          <Textarea
            id="case-result"
            value={form.result}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, result: e.target.value }))
            }
          />
        </div>
        <div>
          <Label htmlFor="case-image">Изображение</Label>
          <Input
            id="case-image"
            placeholder="/images/cases/example.png или https://..."
            value={form.image}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, image: e.target.value }))
            }
          />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <Checkbox
            checked={form.isPublished}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, isPublished: e.target.checked }))
            }
          />
          Опубликовано
        </label>
        <Button type="submit">Сохранить</Button>
        {message ? <p className="text-sm text-slate-700">{message}</p> : null}
      </form>

      <div className="rounded-lg border bg-white p-4">
        <h3 className="text-lg font-semibold">Список кейсов</h3>
        <ul className="mt-3 space-y-2 text-sm text-slate-700">
          {items.map((item) => (
            <li key={item.id} className="rounded border px-3 py-2">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-xs text-slate-500">/{item.slug}</p>
                  <p className="text-xs text-slate-500">
                    {item.isPublished ? "опубликовано" : "черновик"}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onSelectCase(item)}
                >
                  Изменить
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
