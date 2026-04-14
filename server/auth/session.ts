import type { AdminRole } from "@prisma/client";
import { SignJWT, jwtVerify } from "jose";

const SESSION_COOKIE = "petropol_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 12;

function getSecret() {
  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    throw new Error("AUTH_SECRET is not configured");
  }

  return new TextEncoder().encode(secret);
}

export type AdminSession = {
  userId: string;
  email: string;
  role: AdminRole;
};

export async function createSessionToken(session: AdminSession) {
  return new SignJWT({
    email: session.email,
    role: session.role
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(session.userId)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(getSecret());
}

export async function verifySessionToken(token: string) {
  const { payload } = await jwtVerify(token, getSecret());

  return {
    userId: payload.sub ?? "",
    email: String(payload.email ?? ""),
    role: payload.role as AdminRole
  } satisfies AdminSession;
}

export const sessionCookieName = SESSION_COOKIE;
export const sessionTtlSeconds = SESSION_TTL_SECONDS;
