"use client";

import { useState } from "react";
import type { Service } from "@prisma/client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type ServiceEditorProps = { items: Service[] };

export function ServiceEditor({ items }: ServiceEditorProps) {
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({ slug: "", title: "", shortDescription: "", fullDescription: "", seoTitle: "", seoDescription: "", isPublished: false });

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    const response = await fetch("/api/admin/services", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setMessage(response.ok ? "Сохранено. Обновите страницу." : "Ошибка сохранения");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <form className="grid gap-3 rounded-lg border bg-white p-4" onSubmit={onSubmit}>
        <h3 className="text-lg font-semibold">Редактор услуги</h3>
        <div><Label htmlFor="slug">Slug</Label><Input id="slug" value={form.slug} onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))} /></div>
        <div><Label htmlFor="title">Название</Label><Input id="title" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} /></div>
        <div><Label htmlFor="shortDescription">Краткое описание</Label><Input id="shortDescription" value={form.shortDescription} onChange={(e) => setForm((p) => ({ ...p, shortDescription: e.target.value }))} /></div>
        <div><Label htmlFor="fullDescription">Полное описание</Label><Textarea id="fullDescription" value={form.fullDescription} onChange={(e) => setForm((p) => ({ ...p, fullDescription: e.target.value }))} /></div>
        <div><Label htmlFor="seoTitle">SEO title</Label><Input id="seoTitle" value={form.seoTitle} onChange={(e) => setForm((p) => ({ ...p, seoTitle: e.target.value }))} /></div>
        <div><Label htmlFor="seoDescription">SEO description</Label><Input id="seoDescription" value={form.seoDescription} onChange={(e) => setForm((p) => ({ ...p, seoDescription: e.target.value }))} /></div>
        <label className="flex items-center gap-2 text-sm"><Checkbox checked={form.isPublished} onChange={(e) => setForm((p) => ({ ...p, isPublished: e.target.checked }))} />Опубликовано</label>
        <Button type="submit">Сохранить</Button>
        {message ? <p className="text-sm text-slate-700">{message}</p> : null}
      </form>

      <div className="rounded-lg border bg-white p-4">
        <h3 className="text-lg font-semibold">Текущие услуги</h3>
        <ul className="mt-3 space-y-2 text-sm text-slate-700">
          {items.map((item) => (
            <li key={item.id} className="rounded border px-3 py-2">
              <p className="font-medium">{item.title}</p>
              <p className="text-xs text-slate-500">/{item.slug}</p>
              <p className="text-xs text-slate-500">{item.isPublished ? "Опубликовано" : "Черновик"}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
