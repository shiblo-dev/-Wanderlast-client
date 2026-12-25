import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    // Send logged-out visitors to the designed "login first" page,
    // remembering where they were headed so login can bring them back.
    const loginRequiredUrl = new URL("/login-required", request.url);
    const nextPath = `${request.nextUrl.pathname}${request.nextUrl.search}`;
    if (nextPath !== "/") {
      loginRequiredUrl.searchParams.set("next", nextPath);
    }
    return NextResponse.redirect(loginRequiredUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/add-destination", "/all-destination/:id", "/my-booking"], // Specify the routes the proxy applies to
};
