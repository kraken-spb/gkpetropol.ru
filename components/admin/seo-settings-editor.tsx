"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type SeoSettingsEditorProps = {
  initialValues: Record<string, string>;
};

type SeoFormState = {
  seo_default_title: string;
  seo_default_description: string;
  seo_og_image: string;
  seo_canonical_url: string;
};

export function SeoSettingsEditor({ initialValues }: SeoSettingsEditorProps) {
  const [message, setMessage] = useState("");
  const [form, setForm] = useState<SeoFormState>({
    seo_default_title: initialValues.seo_default_title ?? "",
    seo_default_description: initialValues.seo_default_description ?? "",
    seo_og_image: initialValues.seo_og_image ?? "",
    seo_canonical_url: initialValues.seo_canonical_url ?? ""
  });

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    const response = await fetch("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entries: Object.entries(form).map(([key, value]) => ({ key, value }))
      })
    });

    if (!response.ok) {
      const payload = await response.json().catch(() => ({ message: "Save error" }));
      setMessage(payload.message ?? "Save error");
      return;
    }

    setMessage("Saved.");
  };

  return (
    <form className="grid gap-3 rounded-lg border bg-white p-4" onSubmit={onSubmit}>
      <h3 className="text-lg font-semibold">Global SEO settings</h3>
      <div>
        <Label htmlFor="seo-default-title">Default title</Label>
        <Input
          id="seo-default-title"
          value={form.seo_default_title}
          onChange={(event) => setForm((prev) => ({ ...prev, seo_default_title: event.target.value }))}
        />
      </div>
      <div>
        <Label htmlFor="seo-default-description">Default description</Label>
        <Textarea
          id="seo-default-description"
          value={form.seo_default_description}
          onChange={(event) => setForm((prev) => ({ ...prev, seo_default_description: event.target.value }))}
        />
      </div>
      <div>
        <Label htmlFor="seo-og-image">OG image URL</Label>
        <Input
          id="seo-og-image"
          value={form.seo_og_image}
          onChange={(event) => setForm((prev) => ({ ...prev, seo_og_image: event.target.value }))}
        />
      </div>
      <div>
        <Label htmlFor="seo-canonical-url">Canonical base URL</Label>
        <Input
          id="seo-canonical-url"
          value={form.seo_canonical_url}
          onChange={(event) => setForm((prev) => ({ ...prev, seo_canonical_url: event.target.value }))}
        />
      </div>
      <Button type="submit">Save</Button>
      {message ? <p className="text-sm text-slate-700">{message}</p> : null}
      <p className="text-xs text-slate-500">
        Note: these values are stored in DB and ready for runtime integration in metadata helpers.
      </p>
    </form>
  );
}
