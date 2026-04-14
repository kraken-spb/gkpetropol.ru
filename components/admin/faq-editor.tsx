"use client";

import { useMemo, useState } from "react";
import type { FAQ } from "@prisma/client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type FaqEditorProps = { items: FAQ[] };

type FaqFormState = {
  id?: string;
  question: string;
  answer: string;
  sortOrder: number;
  isPublished: boolean;
};

const initialForm: FaqFormState = {
  question: "",
  answer: "",
  sortOrder: 100,
  isPublished: false
};

function mapFaqToForm(item: FAQ): FaqFormState {
  return {
    id: item.id,
    question: item.question,
    answer: item.answer,
    sortOrder: item.sortOrder,
    isPublished: item.isPublished
  };
}

export function FaqEditor({ items }: FaqEditorProps) {
  const [message, setMessage] = useState("");
  const [form, setForm] = useState<FaqFormState>(initialForm);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedFaq = useMemo(() => items.find((item) => item.id === selectedId) ?? null, [items, selectedId]);

  const onSelectFaq = (item: FAQ) => {
    setSelectedId(item.id);
    setForm(mapFaqToForm(item));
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
    const response = await fetch("/api/admin/faq", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    if (!response.ok) {
      const payload = await response.json().catch(() => ({ message: "Save error" }));
      setMessage(payload.message ?? "Save error");
      return;
    }

    setMessage("Saved. Refresh the page to see updated list.");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <form className="grid gap-3 rounded-lg border bg-white p-4" onSubmit={onSubmit}>
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold">{selectedFaq ? "Edit FAQ" : "New FAQ"}</h3>
          {selectedFaq ? (
            <Button type="button" variant="outline" onClick={onCreateNew}>
              Create new
            </Button>
          ) : null}
        </div>
        <div>
          <Label htmlFor="faq-question">Question</Label>
          <Input id="faq-question" value={form.question} onChange={(e) => setForm((prev) => ({ ...prev, question: e.target.value }))} />
        </div>
        <div>
          <Label htmlFor="faq-answer">Answer</Label>
          <Textarea id="faq-answer" value={form.answer} onChange={(e) => setForm((prev) => ({ ...prev, answer: e.target.value }))} />
        </div>
        <div>
          <Label htmlFor="faq-sort-order">Sort order</Label>
          <Input
            id="faq-sort-order"
            type="number"
            value={form.sortOrder}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                sortOrder: Number.isNaN(Number(e.target.value)) ? 0 : Number(e.target.value)
              }))
            }
          />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <Checkbox checked={form.isPublished} onChange={(e) => setForm((prev) => ({ ...prev, isPublished: e.target.checked }))} />
          Published
        </label>
        <Button type="submit">Save</Button>
        {message ? <p className="text-sm text-slate-700">{message}</p> : null}
      </form>

      <div className="rounded-lg border bg-white p-4">
        <h3 className="text-lg font-semibold">FAQ list</h3>
        <ul className="mt-3 space-y-2 text-sm text-slate-700">
          {items.map((item) => (
            <li key={item.id} className="rounded border px-3 py-2">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium">{item.question}</p>
                  <p className="text-xs text-slate-500">Sort: {item.sortOrder}</p>
                  <p className="text-xs text-slate-500">{item.isPublished ? "published" : "draft"}</p>
                </div>
                <Button type="button" variant="outline" onClick={() => onSelectFaq(item)}>
                  Edit
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
