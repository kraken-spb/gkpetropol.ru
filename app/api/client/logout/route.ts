import { NextResponse } from "next/server";

import { clientSessionCookieName } from "@/server/auth/client-session";

export async function POST(request: Request) {
  const response = NextResponse.redirect(new URL("/cabinet/login", request.url));
  response.cookies.set({
    name: clientSessionCookieName,
    value: "",
    maxAge: 0,
    path: "/"
  });

  return response;
}
