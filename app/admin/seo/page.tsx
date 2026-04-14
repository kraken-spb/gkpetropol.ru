import { SeoSettingsEditor } from "@/components/admin/seo-settings-editor";
import { AdminPageShell } from "@/components/layout/admin-page-shell";
import { getSiteSettingsMap } from "@/server/repositories/site-setting-repository";

const seoKeys = ["seo_default_title", "seo_default_description", "seo_og_image", "seo_canonical_url"];

export default async function AdminSeoPage() {
  const initialValues = await getSiteSettingsMap(seoKeys).catch(() => ({}));

  return (
    <AdminPageShell title="SEO" description="Глобальные SEO-настройки сайта.">
      <SeoSettingsEditor initialValues={initialValues} />
    </AdminPageShell>
  );
}
