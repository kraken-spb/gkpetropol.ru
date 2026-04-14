import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";

import { adminUserUpsertSchema } from "@/features/admin/validation";
import { listAdminUsers, saveAdminUser } from "@/server/repositories/admin-user-repository";

export async function GET() {
  const items = await listAdminUsers();

  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = adminUserUpsertSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
  }

  try {
    const item = await saveAdminUser(parsed.data);
    return NextResponse.json({ item });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return NextResponse.json({ message: "Email already exists" }, { status: 409 });
    }

    return NextResponse.json({ message: "Failed to save admin user" }, { status: 400 });
  }
}
