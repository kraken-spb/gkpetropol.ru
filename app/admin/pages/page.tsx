import { PageEditor } from "@/components/admin/page-editor";
import { AdminPageShell } from "@/components/layout/admin-page-shell";
import { listAllPages } from "@/server/repositories/page-repository";

export default async function AdminPagesPage() {
  const pages = await listAllPages().catch(() => []);
  return (
    <AdminPageShell title="Страницы" description="Управление контентом и SEO-текстами страниц.">
      <PageEditor items={pages} />
    </AdminPageShell>
  );
}
