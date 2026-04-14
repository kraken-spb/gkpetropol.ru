import { NextResponse } from "next/server";

import { listLeads } from "@/server/repositories/lead-repository";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") as
    | "NEW"
    | "IN_PROGRESS"
    | "CONTACTED"
    | "WON"
    | "LOST"
    | "SPAM"
    | null;

  const leads = await listLeads(status ?? undefined);
  return NextResponse.json({ items: leads });
}
