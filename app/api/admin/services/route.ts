import { NextResponse } from "next/server";

import { serviceUpsertSchema } from "@/features/admin/validation";
import { listAllServices, upsertService } from "@/server/repositories/service-repository";

export async function GET() {
  const services = await listAllServices();
  return NextResponse.json({ items: services });
}

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = serviceUpsertSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
  }

  const service = await upsertService({
    ...parsed.data,
    seoTitle: parsed.data.seoTitle || null,
    seoDescription: parsed.data.seoDescription || null
  });

  return NextResponse.json({ item: service });
}
