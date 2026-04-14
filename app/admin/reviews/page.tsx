import { ReviewEditor } from "@/components/admin/review-editor";
import { AdminPageShell } from "@/components/layout/admin-page-shell";
import { listReviews } from "@/server/repositories/review-repository";

export default async function AdminReviewsPage() {
  const items = await listReviews().catch(() => []);

  return (
    <AdminPageShell title="Отзывы" description="Создание, редактирование и публикация отзывов.">
      <ReviewEditor items={items} />
    </AdminPageShell>
  );
}
