import { redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getCurrentClientSession } from "@/server/auth/get-client-session";
import { listClientLeads } from "@/server/repositories/lead-repository";
import { leadStatusLabels } from "@/shared/constants";

const statusClassName: Record<keyof typeof leadStatusLabels, string> = {
  NEW: "bg-slate-100 text-slate-700",
  IN_PROGRESS: "bg-amber-100 text-amber-800",
  CONTACTED: "bg-cyan-100 text-cyan-800",
  WON: "bg-emerald-100 text-emerald-800",
  LOST: "bg-rose-100 text-rose-800",
  SPAM: "bg-slate-200 text-slate-700"
};

export default async function ClientCabinetPage() {
  const session = await getCurrentClientSession();
  if (!session) {
    redirect("/cabinet/login");
  }

  const leads = await listClientLeads(session.userId, session.email);

  return (
    <section className="container py-10 md:py-14">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Личный кабинет</h1>
          <p className="mt-2 text-slate-600">
            {session.name ? `${session.name},` : "Вы"} отслеживаете статусы заявок в одном месте.
          </p>
        </div>
        <form action="/api/client/logout" method="post">
          <Button type="submit" variant="outline">
            Выйти
          </Button>
        </form>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Ваши заявки</CardTitle>
        </CardHeader>
        <CardContent>
          {leads.length ? (
            <div className="rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Номер</TableHead>
                    <TableHead>Дата</TableHead>
                    <TableHead>Маршрут</TableHead>
                    <TableHead>Груз</TableHead>
                    <TableHead>Статус</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leads.map((lead) => (
                    <TableRow key={lead.id}>
                      <TableCell className="font-mono text-xs">{lead.id.slice(-8).toUpperCase()}</TableCell>
                      <TableCell>{new Date(lead.createdAt).toLocaleString("ru-RU")}</TableCell>
                      <TableCell>{lead.route}</TableCell>
                      <TableCell>{lead.cargoType}</TableCell>
                      <TableCell>
                        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusClassName[lead.status]}`}>
                          {leadStatusLabels[lead.status]}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <p className="text-sm text-slate-600">
              Пока заявок не найдено. Оставьте заявку на сайте с этим же email, и она появится в кабинете автоматически.
            </p>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
