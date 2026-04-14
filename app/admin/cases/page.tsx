import { CaseEditor } from "@/components/admin/case-editor";
import { AdminPageShell } from "@/components/layout/admin-page-shell";
import { listCases } from "@/server/repositories/case-repository";

export default async function AdminCasesPage() {
  const items = await listCases().catch(() => []);

  return (
    <AdminPageShell title="Кейсы" description="Создание, редактирование и публикация кейсов.">
      <CaseEditor items={items} />
    </AdminPageShell>
  );
}
