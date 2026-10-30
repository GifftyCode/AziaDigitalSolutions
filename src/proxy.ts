import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Maintenance mode. Set MAINTENANCE_MODE=true on the host and every page shows the maintenance screen
 * (HTTP 503, so search engines come back later and do not drop the pages).
 * Team members can still browse: open any page once with ?preview=<MAINTENANCE_BYPASS_KEY> and a cookie keeps access.
 */
export function proxy(request: NextRequest) {
  if (process.env.MAINTENANCE_MODE !== "true") return NextResponse.next();

  const key = process.env.MAINTENANCE_BYPASS_KEY;
  const { searchParams } = request.nextUrl;
  if (key && searchParams.get("preview") === key) {
    const url = request.nextUrl.clone();
    url.searchParams.delete("preview");
    const res = NextResponse.redirect(url);
    res.cookies.set("azia_preview", "1", { httpOnly: true, sameSite: "lax", secure: true, path: "/", maxAge: 60 * 60 * 8 });
    return res;
  }
  if (key && request.cookies.get("azia_preview")?.value === "1") return NextResponse.next();

  const res = NextResponse.rewrite(new URL("/maintenance", request.url), { status: 503 });
  res.headers.set("Retry-After", "3600");
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export const config = {
  // Leave the maintenance page itself, Next internals, API routes and static files alone.
  matcher: ["/((?!maintenance|api|_next/static|_next/image|brand|template|placeholders|favicon.ico|.*\\..*).*)"],
};
