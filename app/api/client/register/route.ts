import { NextResponse } from "next/server";

import { clientRegisterSchema } from "@/features/client-auth/validation";
import { createClientSessionToken, clientSessionCookieName, clientSessionTtlSeconds } from "@/server/auth/client-session";
import { hashPassword } from "@/server/auth/password";
import { createClientUser, findClientUserByEmail } from "@/server/repositories/client-user-repository";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = clientRegisterSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ message: "Некорректные данные регистрации" }, { status: 400 });
  }

  const email = parsed.data.email.trim().toLowerCase();
  const existing = await findClientUserByEmail(email);
  if (existing) {
    return NextResponse.json({ message: "Пользователь с таким email уже существует" }, { status: 409 });
  }

  const user = await createClientUser({
    email,
    name: parsed.data.name?.trim() || null,
    passwordHash: hashPassword(parsed.data.password)
  });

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
