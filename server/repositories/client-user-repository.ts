import type { Prisma } from "@prisma/client";

import { db } from "@/server/db";

export async function findClientUserByEmail(email: string) {
  return db.clientUser.findUnique({
    where: { email: email.toLowerCase() }
  });
}

export async function createClientUser(data: Prisma.ClientUserCreateInput) {
  return db.clientUser.create({ data });
}
