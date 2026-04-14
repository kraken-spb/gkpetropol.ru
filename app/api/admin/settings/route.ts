import { NextResponse } from "next/server";

import { siteSettingsUpsertSchema } from "@/features/admin/validation";
import { listSiteSettings, upsertSiteSettings } from "@/server/repositories/site-setting-repository";

export async function GET() {
  const items = await listSiteSettings();
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = siteSettingsUpsertSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
  }

  const sanitizedEntries = parsed.data.entries.map((entry) => ({
    key: entry.key.trim(),
    value: entry.value.trim()
  }));

  const hasInvalidKey = sanitizedEntries.some((entry) => !entry.key);
  if (hasInvalidKey) {
    return NextResponse.json({ message: "Setting key is required" }, { status: 400 });
  }

  const items = await upsertSiteSettings(sanitizedEntries);
  return NextResponse.json({ items });
}
