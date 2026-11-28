import { NextResponse } from "next/server";
import { generateRouteMarkdown } from "@/lib/markdown-corpus";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const path = searchParams.get("path") ?? "/";
  const body = generateRouteMarkdown(path);

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=3600",
      Vary: "Accept",
    },
  });
}
