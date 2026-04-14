import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { getSessionFromToken } from "@/server/auth/get-session";
import { getClientSessionFromToken } from "@/server/auth/get-client-session";
import { clientSessionCookieName } from "@/server/auth/client-session";
import { sessionCookieName } from "@/server/auth/session";

const adminPath = "/admin";
const adminLoginPath = "/admin/login";
const cabinetPath = "/cabinet";
const cabinetLoginPath = "/cabinet/login";
const cabinetRegisterPath = "/cabinet/register";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminPage = pathname.startsWith(adminPath);
  const isAdminApi = pathname.startsWith("/api/admin");
  const isCabinetPage = pathname.startsWith(cabinetPath);
  const isClientApi = pathname.startsWith("/api/client");

  if (!isAdminPage && !isAdminApi && !isCabinetPage && !isClientApi) {
    return NextResponse.next();
  }

  if (pathname === adminLoginPath) {
    const token = request.cookies.get(sessionCookieName)?.value;
    const session = await getSessionFromToken(token);

    if (session) {
      return NextResponse.redirect(new URL(adminPath, request.url));
    }

    return NextResponse.next();
  }

  if (pathname === "/api/admin/login") {
    return NextResponse.next();
  }

  if (isAdminPage || isAdminApi) {
    const token = request.cookies.get(sessionCookieName)?.value;
    const session = await getSessionFromToken(token);

    if (session) {
      return NextResponse.next();
    }

    if (isAdminApi) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const loginUrl = new URL(adminLoginPath, request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (
    pathname === cabinetLoginPath ||
    pathname === cabinetRegisterPath ||
    pathname === "/api/client/login" ||
    pathname === "/api/client/register" ||
    pathname === "/api/client/logout"
  ) {
    return NextResponse.next();
  }

  const token = request.cookies.get(clientSessionCookieName)?.value;
  const session = await getClientSessionFromToken(token);

  if (session) {
    return NextResponse.next();
  }

  if (isClientApi) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const loginUrl = new URL(cabinetLoginPath, request.url);
  loginUrl.searchParams.set("next", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*", "/cabinet/:path*", "/api/client/:path*"]
};
