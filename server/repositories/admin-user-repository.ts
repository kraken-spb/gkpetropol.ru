import type { AdminRole } from "@prisma/client";

import { hashPassword } from "@/server/auth/password";
import { db } from "@/server/db";

type SaveAdminUserInput = {
  id?: string;
  email: string;
  role: AdminRole;
  password?: string;
};

export async function listAdminUsers() {
  return db.adminUser.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      email: true,
      role: true,
      createdAt: true
    }
  });
}

export async function saveAdminUser(data: SaveAdminUserInput) {
  const normalizedEmail = data.email.trim().toLowerCase();

  if (data.id) {
    return db.adminUser.update({
      where: { id: data.id },
      data: {
        email: normalizedEmail,
        role: data.role,
        ...(data.password
          ? {
              passwordHash: hashPassword(data.password)
            }
          : {})
      },
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true
      }
    });
  }

  if (!data.password) {
    throw new Error("Password is required");
  }

  return db.adminUser.create({
    data: {
      email: normalizedEmail,
      role: data.role,
      passwordHash: hashPassword(data.password)
    },
    select: {
      id: true,
      email: true,
      role: true,
      createdAt: true
    }
  });
}
