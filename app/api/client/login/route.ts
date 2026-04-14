import { NextResponse } from "next/server";

import { clientLoginSchema } from "@/features/client-auth/validation";
import { createClientSessionToken, clientSessionCookieName, clientSessionTtlSeconds } from "@/server/auth/client-session";
import { verifyPassword } from "@/server/auth/password";
import { findClientUserByEmail } from "@/server/repositories/client-user-repository";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = clientLoginSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ message: "Некорректные учетные данные" }, { status: 400 });
  }

  const user = await findClientUserByEmail(parsed.data.email.trim().toLowerCase());
  if (!user || !verifyPassword(parsed.data.password, user.passwordHash)) {
    return NextResponse.json({ message: "Неверный email или пароль" }, { status: 401 });
  }

  const token = await createClientSessionToken({
    userId: user.id,
    email: user.email,
    name: user.name ?? undefined
  });

  const isHttps = request.headers.get("x-forwarded-proto") === "https" || new URL(request.url).protocol === "https:";
  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: clientSessionCookieName,
    value: token,
    httpOnly: true,
    secure: isHttps,
    sameSite: "lax",
    path: "/",
    maxAge: clientSessionTtlSeconds
  });

  return response;
}
