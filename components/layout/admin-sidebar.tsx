import Link from "next/link";

import { Button } from "@/components/ui/button";
import { adminNav } from "@/lib/site-config";

export function AdminSidebar() {
  return (
    <aside className="w-full border-b bg-slate-900 p-4 text-white md:min-h-screen md:w-64 md:border-b-0 md:border-r">
      <div className="mb-6 flex items-center justify-between md:block">
        <Link href="/admin" className="text-lg font-semibold">
          Admin
        </Link>
        <form action="/api/admin/logout" method="post">
          <Button type="submit" variant="secondary" size="sm">
            Выход
          </Button>
        </form>
      </div>

      <nav className="grid gap-2">
        {adminNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded px-3 py-2 text-sm text-slate-200 transition hover:bg-slate-800 hover:text-white"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
