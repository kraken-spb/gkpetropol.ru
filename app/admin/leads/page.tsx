import Link from "next/link";

import { LeadStatusControl } from "@/components/admin/lead-status-control";
import { AdminPageShell } from "@/components/layout/admin-page-shell";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { listLeads } from "@/server/repositories/lead-repository";
import { leadStatusLabels } from "@/shared/constants";

const statuses = ["NEW", "IN_PROGRESS", "CONTACTED", "WON", "LOST", "SPAM"] as const;

export default async function AdminLeadsPage({ searchParams }: { searchParams: Promise<{ status?: (typeof statuses)[number] }> }) {
  const { status } = await searchParams;
  const leads = await listLeads(status).catch(() => []);

  return (
    <AdminPageShell title="Заявки" description="Просмотр, фильтрация и обновление статусов заявок.">
      <div className="flex flex-wrap gap-2">
        <Badge variant={!status ? "default" : "outline"}><Link href="/admin/leads">Все</Link></Badge>
        {statuses.map((item) => (
          <Badge key={item} variant={status === item ? "default" : "outline"}>
            <Link href={`/admin/leads?status=${item}`}>{leadStatusLabels[item]}</Link>
          </Badge>
        ))}
      </div>
      <div className="rounded-lg border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Дата</TableHead>
              <TableHead>Имя</TableHead>
              <TableHead>Телефон</TableHead>
              <TableHead>Маршрут</TableHead>
              <TableHead>Источник</TableHead>
              <TableHead>Статус</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leads.map((lead) => (
              <TableRow key={lead.id}>
                <TableCell>{new Date(lead.createdAt).toLocaleString("ru-RU")}</TableCell>
                <TableCell>{lead.name}</TableCell>
                <TableCell>{lead.phone}</TableCell>
                <TableCell>{lead.route}</TableCell>
                <TableCell>{lead.source ?? "site"}</TableCell>
                <TableCell><LeadStatusControl leadId={lead.id} current={lead.status} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </AdminPageShell>
  );
}
