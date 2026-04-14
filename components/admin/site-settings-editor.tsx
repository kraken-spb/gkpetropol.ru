"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type SiteSettingsEditorProps = {
  initialValues: Record<string, string>;
};

type SiteSettingsFormState = {
  company_legal_name: string;
  company_inn: string;
  company_ogrn: string;
  contact_phone: string;
  contact_email: string;
  contact_address: string;
  contact_work_hours: string;
  social_telegram: string;
  social_whatsapp: string;
};

export function SiteSettingsEditor({ initialValues }: SiteSettingsEditorProps) {
  const [message, setMessage] = useState("");
  const [form, setForm] = useState<SiteSettingsFormState>({
    company_legal_name: initialValues.company_legal_name ?? "",
    company_inn: initialValues.company_inn ?? "",
    company_ogrn: initialValues.company_ogrn ?? "",
    contact_phone: initialValues.contact_phone ?? "",
    contact_email: initialValues.contact_email ?? "",
    contact_address: initialValues.contact_address ?? "",
    contact_work_hours: initialValues.contact_work_hours ?? "",
    social_telegram: initialValues.social_telegram ?? "",
    social_whatsapp: initialValues.social_whatsapp ?? ""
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
      <h3 className="text-lg font-semibold">Website content settings</h3>
      <div>
        <Label htmlFor="settings-legal-name">Legal name</Label>
        <Input
          id="settings-legal-name"
          value={form.company_legal_name}
          onChange={(event) => setForm((prev) => ({ ...prev, company_legal_name: event.target.value }))}
        />
      </div>
      <div>
        <Label htmlFor="settings-inn">INN</Label>
        <Input id="settings-inn" value={form.company_inn} onChange={(event) => setForm((prev) => ({ ...prev, company_inn: event.target.value }))} />
      </div>
      <div>
        <Label htmlFor="settings-ogrn">OGRN</Label>
        <Input
          id="settings-ogrn"
          value={form.company_ogrn}
          onChange={(event) => setForm((prev) => ({ ...prev, company_ogrn: event.target.value }))}
        />
      </div>
      <div>
        <Label htmlFor="settings-phone">Phone</Label>
        <Input
          id="settings-phone"
          value={form.contact_phone}
          onChange={(event) => setForm((prev) => ({ ...prev, contact_phone: event.target.value }))}
        />
      </div>
      <div>
        <Label htmlFor="settings-email">Email</Label>
        <Input
          id="settings-email"
          value={form.contact_email}
          onChange={(event) => setForm((prev) => ({ ...prev, contact_email: event.target.value }))}
        />
      </div>
      <div>
        <Label htmlFor="settings-address">Address</Label>
        <Input
          id="settings-address"
          value={form.contact_address}
          onChange={(event) => setForm((prev) => ({ ...prev, contact_address: event.target.value }))}
        />
      </div>
      <div>
        <Label htmlFor="settings-work-hours">Work hours</Label>
        <Input
          id="settings-work-hours"
          value={form.contact_work_hours}
          onChange={(event) => setForm((prev) => ({ ...prev, contact_work_hours: event.target.value }))}
        />
      </div>
      <div>
        <Label htmlFor="settings-telegram">Telegram URL</Label>
        <Input
          id="settings-telegram"
          value={form.social_telegram}
          onChange={(event) => setForm((prev) => ({ ...prev, social_telegram: event.target.value }))}
        />
      </div>
      <div>
        <Label htmlFor="settings-whatsapp">WhatsApp URL</Label>
        <Input
          id="settings-whatsapp"
          value={form.social_whatsapp}
          onChange={(event) => setForm((prev) => ({ ...prev, social_whatsapp: event.target.value }))}
        />
      </div>

      <Button type="submit">Save</Button>
      {message ? <p className="text-sm text-slate-700">{message}</p> : null}
      <p className="text-xs text-slate-500">
        Note: these values are stored in DB and ready for runtime integration in `site-config`.
      </p>
    </form>
  );
}
