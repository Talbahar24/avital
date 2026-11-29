import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const lower = pathname.toLowerCase();
  if (lower.startsWith("/admin") && pathname !== lower) {
    const url = request.nextUrl.clone();
    url.pathname = lower;
    return NextResponse.redirect(url);
  }

  const host = request.headers.get("host")?.split(":")[0] ?? request.nextUrl.hostname;
  const isLocal = host === "localhost" || host === "127.0.0.1" || host === "::1";
  const isAdmin = pathname.startsWith("/admin") || pathname.startsWith("/api/admin");
  if (!isLocal && !isAdmin && pathname !== "/maintenance") {
    const url = request.nextUrl.clone();
    url.pathname = "/maintenance";
    return NextResponse.rewrite(url);
  }

  if (!pathname.startsWith("/admin") || pathname.startsWith("/admin/login")) {
    return NextResponse.next();
  }
  if (request.cookies.get("avital_admin")?.value) return NextResponse.next();
  const login = new URL("/admin/login", request.url);
  login.searchParams.set("from", pathname);
  return NextResponse.redirect(login);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|images/|fonts/|favicon.ico|robots.txt).*)"],
};
