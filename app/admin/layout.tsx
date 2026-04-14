import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { getCurrentAdminSession } from "@/server/auth/get-session";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getCurrentAdminSession();

  if (!session) {
    return <>{children}</>;
  }

  return (
    <div className="md:flex md:min-h-screen">
      <AdminSidebar />
      <main className="flex-1 bg-slate-50 p-4 md:p-8">{children}</main>
    </div>
  );
}
