import { NextResponse } from "next/server";

import { pageUpsertSchema } from "@/features/admin/validation";
import { listAllPages, upsertPage } from "@/server/repositories/page-repository";

export async function GET() {
  const pages = await listAllPages();
  return NextResponse.json({ items: pages });
}

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = pageUpsertSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
  }

  const page = await upsertPage({
    ...parsed.data,
    seoTitle: parsed.data.seoTitle || null,
    seoDescription: parsed.data.seoDescription || null
  });

  return NextResponse.json({ item: page });
}
