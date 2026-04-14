import { cookies } from "next/headers";

import { clientSessionCookieName, verifyClientSessionToken } from "@/server/auth/client-session";

export async function getCurrentClientSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(clientSessionCookieName)?.value;

  if (!token) {
    return null;
  }

  try {
    return await verifyClientSessionToken(token);
  } catch {
    return null;
  }
}

export async function getClientSessionFromToken(token?: string) {
  if (!token) return null;

  try {
    return await verifyClientSessionToken(token);
  } catch {
    return null;
  }
}
