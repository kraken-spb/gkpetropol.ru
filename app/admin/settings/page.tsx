import { SiteSettingsEditor } from "@/components/admin/site-settings-editor";
import { AdminPageShell } from "@/components/layout/admin-page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getSiteSettingsMap } from "@/server/repositories/site-setting-repository";

const integrations = [
  { key: "SMTP", enabled: Boolean(process.env.SMTP_HOST) },
  { key: "Telegram", enabled: Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) },
  { key: "CRM webhook", enabled: Boolean(process.env.CRM_WEBHOOK_URL) },
  { key: "Yandex.Metrika", enabled: Boolean(process.env.YANDEX_METRIKA_ID) },
  { key: "GA4", enabled: Boolean(process.env.NEXT_PUBLIC_GA4_ID) }
];

const settingKeys = [
  "company_legal_name",
  "company_inn",
  "company_ogrn",
  "contact_phone",
  "contact_email",
  "contact_address",
  "contact_work_hours",
  "social_telegram",
  "social_whatsapp"
];

export default async function AdminSettingsPage() {
  const initialValues = await getSiteSettingsMap(settingKeys).catch(() => ({}));

  return (
    <AdminPageShell title="Настройки сайта" description="Редактирование ключевых реквизитов и статуса интеграций.">
      <div className="grid gap-6 xl:grid-cols-[1.1fr_1fr]">
        <SiteSettingsEditor initialValues={initialValues} />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-1">
          {integrations.map((item) => (
            <Card key={item.key}>
              <CardHeader>
                <CardTitle>{item.key}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-700">{item.enabled ? "Подключено" : "Не настроено"}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminPageShell>
  );
}
