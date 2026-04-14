import { NextResponse } from "next/server";

import { leadStatusSchema } from "@/features/admin/validation";
import { updateLeadStatus } from "@/server/repositories/lead-repository";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const payload = await request.json().catch(() => null);
  const parsed = leadStatusSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ message: "Некорректный статус" }, { status: 400 });
  }

  const lead = await updateLeadStatus(id, parsed.data.status);
  return NextResponse.json({ item: lead });
}