import { NextResponse } from "next/server";

import { sessionCookieName } from "@/server/auth/session";

export async function POST(request: Request) {
  const response = NextResponse.redirect(new URL("/admin/login", request.url));
  response.cookies.set({
    name: sessionCookieName,
    value: "",
    maxAge: 0,
    path: "/"
  });

  return response;
}
