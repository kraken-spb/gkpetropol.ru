import { NextResponse } from "next/server";

import { caseUpsertSchema } from "@/features/admin/validation";
import { listCases, saveCase } from "@/server/repositories/case-repository";

export async function GET() {
  const items = await listCases();
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = caseUpsertSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
  }

  try {
    const item = await saveCase({
      ...parsed.data,
      image: parsed.data.image || null
    });

    return NextResponse.json({ item });
  } catch {
    return NextResponse.json({ message: "Failed to save case" }, { status: 400 });
  }
}
