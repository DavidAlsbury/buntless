import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accept = (request.headers.get("accept") ?? "").toLowerCase();

  // Only negotiate text/markdown when explicitly requested (and not a normal browser HTML request)
  const wantsMarkdown =
    accept.includes("text/markdown") && !accept.includes("text/html");

  if (
    wantsMarkdown &&
    !pathname.startsWith("/api/") &&
    !pathname.startsWith("/_next/") &&
    !pathname.startsWith("/.well-known/") &&
    !pathname.endsWith(".txt") &&
    !pathname.endsWith(".xml") &&
    !pathname.endsWith(".json") &&
    !pathname.endsWith(".ico") &&
    !pathname.endsWith(".png")
  ) {
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = "/api/markdown";
    rewriteUrl.searchParams.set("path", pathname);
    return NextResponse.rewrite(rewriteUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon|apple-icon|opengraph-image).*)",
  ],
};
