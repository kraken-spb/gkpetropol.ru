import { SignJWT, jwtVerify } from "jose";

const CLIENT_SESSION_COOKIE = "petropol_client_session";
const CLIENT_SESSION_TTL_SECONDS = 60 * 60 * 24 * 14;

function getSecret() {
  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    throw new Error("AUTH_SECRET is not configured");
  }

  return new TextEncoder().encode(secret);
}

export type ClientSession = {
  userId: string;
  email: string;
  name?: string;
};

export async function createClientSessionToken(session: ClientSession) {
  return new SignJWT({
    email: session.email,
    name: session.name ?? ""
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(session.userId)
    .setIssuedAt()
    .setExpirationTime(`${CLIENT_SESSION_TTL_SECONDS}s`)
    .sign(getSecret());
}

export async function verifyClientSessionToken(token: string) {
  const { payload } = await jwtVerify(token, getSecret());

  return {
    userId: payload.sub ?? "",
    email: String(payload.email ?? ""),
    name: String(payload.name ?? "") || undefined
  } satisfies ClientSession;
}

export const clientSessionCookieName = CLIENT_SESSION_COOKIE;
export const clientSessionTtlSeconds = CLIENT_SESSION_TTL_SECONDS;
