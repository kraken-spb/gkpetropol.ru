import { NextResponse } from "next/server";

import { adminLoginSchema } from "@/features/admin/validation";
import { createSessionToken, sessionCookieName, sessionTtlSeconds } from "@/server/auth/session";
import { db } from "@/server/db";
import { verifyPassword } from "@/server/auth/password";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = adminLoginSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid credentials payload" }, { status: 400 });
  }

  const user = await db.adminUser.findUnique({ where: { email: parsed.data.email } });
  if (!user || !verifyPassword(parsed.data.password, user.passwordHash)) {
    return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });
  }

  const token = await createSessionToken({ userId: user.id, email: user.email, role: user.role });
  const isHttps = request.headers.get("x-forwarded-proto") === "https" || new URL(request.url).protocol === "https:";
  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: sessionCookieName,
    value: token,
    httpOnly: true,
    secure: isHttps,
    sameSite: "lax",
    path: "/",
    maxAge: sessionTtlSeconds
  });

  return response;
}
