import { NextRequest, NextResponse } from "next/server";

import { leadSchema } from "@/features/leads/validation";
import { clientSessionCookieName } from "@/server/auth/client-session";
import { getClientSessionFromToken } from "@/server/auth/get-client-session";
import { logger } from "@/server/logger";
import { applyRateLimit } from "@/server/rate-limit";
import { registerLead } from "@/server/lead-service";

function getClientIp(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0]?.trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rate = applyRateLimit(`leads:${ip}`);
  if (rate.limited) {
    return NextResponse.json({ message: "Слишком много запросов. Попробуйте позже." }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Некорректные данные формы", errors: parsed.error.flatten() }, { status: 400 });
  }

  if (parsed.data.honeypot && parsed.data.honeypot.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const clientToken = request.cookies.get(clientSessionCookieName)?.value;
  const clientSession = await getClientSessionFromToken(clientToken);

  try {
    const lead = await registerLead({
      ...parsed.data,
      email: parsed.data.email || clientSession?.email || undefined,
      clientUserId: clientSession?.userId,
      ip,
      userAgent: request.headers.get("user-agent") ?? undefined
    });

    return NextResponse.json({ ok: true, id: lead.id });
  } catch (error) {
    logger.error("Lead create failed", { error: String(error) });
    return NextResponse.json({ message: "Не удалось отправить заявку" }, { status: 500 });
  }
}
