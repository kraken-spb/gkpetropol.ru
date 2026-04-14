import { AdminUserEditor } from "@/components/admin/admin-user-editor";
import { AdminPageShell } from "@/components/layout/admin-page-shell";
import { listAdminUsers } from "@/server/repositories/admin-user-repository";

export default async function AdminUsersPage() {
  const users = await listAdminUsers().catch(() => []);

  return (
    <AdminPageShell title="Пользователи админки" description="Создание, редактирование ролей и сброс паролей.">
      <AdminUserEditor items={users} />
    </AdminPageShell>
  );
}
