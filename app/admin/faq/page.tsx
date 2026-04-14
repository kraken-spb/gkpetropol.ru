import { FaqEditor } from "@/components/admin/faq-editor";
import { AdminPageShell } from "@/components/layout/admin-page-shell";
import { listFaqItems } from "@/server/repositories/faq-repository";

export default async function AdminFaqPage() {
  const items = await listFaqItems().catch(() => []);

  return (
    <AdminPageShell title="FAQ" description="Создание, редактирование и публикация FAQ.">
      <FaqEditor items={items} />
    </AdminPageShell>
  );
}
