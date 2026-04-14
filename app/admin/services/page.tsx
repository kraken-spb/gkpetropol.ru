import { ServiceEditor } from "@/components/admin/service-editor";
import { AdminPageShell } from "@/components/layout/admin-page-shell";
import { listAllServices } from "@/server/repositories/service-repository";

export default async function AdminServicesPage() {
  const services = await listAllServices().catch(() => []);
  return (
    <AdminPageShell title="Услуги" description="Создание, редактирование и публикация услуг.">
      <ServiceEditor items={services} />
    </AdminPageShell>
  );
}
