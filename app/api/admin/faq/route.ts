import { NextResponse } from "next/server";

import { faqUpsertSchema } from "@/features/admin/validation";
import { listFaqItems, saveFaqItem } from "@/server/repositories/faq-repository";

export async function GET() {
  const items = await listFaqItems();
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = faqUpsertSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
  }

  try {
    const item = await saveFaqItem(parsed.data);
    return NextResponse.json({ item });
  } catch {
    return NextResponse.json({ message: "Failed to save FAQ" }, { status: 400 });
  }
}
