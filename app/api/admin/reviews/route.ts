import { NextResponse } from "next/server";

import { reviewUpsertSchema } from "@/features/admin/validation";
import { listReviews, saveReview } from "@/server/repositories/review-repository";

export async function GET() {
  const items = await listReviews();
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = reviewUpsertSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
  }

  try {
    const item = await saveReview({
      ...parsed.data,
      companyName: parsed.data.companyName || null
    });

    return NextResponse.json({ item });
  } catch {
    return NextResponse.json({ message: "Failed to save review" }, { status: 400 });
  }
}
