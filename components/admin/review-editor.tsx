"use client";

import { useMemo, useState } from "react";
import type { Review } from "@prisma/client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type ReviewEditorProps = { items: Review[] };

type ReviewFormState = {
  id?: string;
  authorName: string;
  companyName: string;
  text: string;
  rating: number;
  isPublished: boolean;
};

const initialForm: ReviewFormState = {
  authorName: "",
  companyName: "",
  text: "",
  rating: 5,
  isPublished: false
};

function mapReviewToForm(item: Review): ReviewFormState {
  return {
    id: item.id,
    authorName: item.authorName,
    companyName: item.companyName ?? "",
    text: item.text,
    rating: item.rating,
    isPublished: item.isPublished
  };
}

export function ReviewEditor({ items }: ReviewEditorProps) {
  const [message, setMessage] = useState("");
  const [form, setForm] = useState<ReviewFormState>(initialForm);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedReview = useMemo(() => items.find((item) => item.id === selectedId) ?? null, [items, selectedId]);

  const onSelectReview = (item: Review) => {
    setSelectedId(item.id);
    setForm(mapReviewToForm(item));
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

    const response = await fetch("/api/admin/reviews", {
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
          <h3 className="text-lg font-semibold">{selectedReview ? "Edit review" : "New review"}</h3>
          {selectedReview ? (
            <Button type="button" variant="outline" onClick={onCreateNew}>
              Create new
            </Button>
          ) : null}
        </div>
        <div>
          <Label htmlFor="review-author">Author name</Label>
          <Input
            id="review-author"
            value={form.authorName}
            onChange={(event) => setForm((prev) => ({ ...prev, authorName: event.target.value }))}
          />
        </div>
        <div>
          <Label htmlFor="review-company">Company</Label>
          <Input
            id="review-company"
            value={form.companyName}
            onChange={(event) => setForm((prev) => ({ ...prev, companyName: event.target.value }))}
          />
        </div>
        <div>
          <Label htmlFor="review-text">Text</Label>
          <Textarea
            id="review-text"
            value={form.text}
            onChange={(event) => setForm((prev) => ({ ...prev, text: event.target.value }))}
          />
        </div>
        <div>
          <Label htmlFor="review-rating">Rating (1-5)</Label>
          <Input
            id="review-rating"
            type="number"
            min={1}
            max={5}
            value={form.rating}
            onChange={(event) =>
              setForm((prev) => ({
                ...prev,
                rating: Number.isNaN(Number(event.target.value)) ? 1 : Number(event.target.value)
              }))
            }
          />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <Checkbox
            checked={form.isPublished}
            onChange={(event) => setForm((prev) => ({ ...prev, isPublished: event.target.checked }))}
          />
          Published
        </label>
        <Button type="submit">Save</Button>
        {message ? <p className="text-sm text-slate-700">{message}</p> : null}
      </form>

      <div className="rounded-lg border bg-white p-4">
        <h3 className="text-lg font-semibold">Reviews list</h3>
        <ul className="mt-3 space-y-2 text-sm text-slate-700">
          {items.map((item) => (
            <li key={item.id} className="rounded border px-3 py-2">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium">{item.authorName}</p>
                  <p className="text-xs text-slate-500">{item.companyName ?? "-"}</p>
                  <p className="text-xs text-slate-500">
                    Rating: {item.rating}/5, {item.isPublished ? "published" : "draft"}
                  </p>
                </div>
                <Button type="button" variant="outline" onClick={() => onSelectReview(item)}>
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
