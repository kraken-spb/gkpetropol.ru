import type { LeadStatus, Prisma } from "@prisma/client";

import { db } from "@/server/db";

export async function createLead(data: Prisma.LeadCreateInput) {
  return db.lead.create({ data });
}

export async function listLeads(status?: LeadStatus) {
  return db.lead.findMany({
    where: status ? { status } : undefined,
    orderBy: { createdAt: "desc" }
  });
}

export async function updateLeadStatus(id: string, status: LeadStatus) {
  return db.lead.update({
    where: { id },
    data: { status }
  });
}

export async function listClientLeads(clientUserId?: string, email?: string) {
  if (!clientUserId && !email) {
    return [];
  }

  const normalizedEmail = email?.toLowerCase();

  return db.lead.findMany({
    where: {
      OR: [
        ...(clientUserId ? [{ clientUserId }] : []),
        ...(normalizedEmail ? [{ email: { equals: normalizedEmail, mode: "insensitive" as const } }] : [])
      ]
    },
    orderBy: { createdAt: "desc" }
  });
}
